// Shared pieces for the /admin editorial area (client-only).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Navigate, useLocation, useNavigate } from "@tanstack/react-router";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type Role = "editor" | "developer";

export function useEditor() {
  // undefined = Supabase has not answered yet, so nobody is sent away too early.
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  // The role is kept with the user it belongs to, so it never applies to another account.
  const [checked, setChecked] = useState<{ userId: string; role: Role | null } | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  // Depends on the user, not the session: Supabase sends a new session object
  // each time the browser tab is opened again or the login is renewed. Checking
  // the role again then would close the editor and lose unsaved text.
  const userId = session?.user.id;
  useEffect(() => {
    if (!userId) return setChecked(null);
    let current = true;
    supabase
      .from("editors")
      .select("role")
      .eq("user_id", userId)
      .maybeSingle()
      .then(({ data }) => {
        if (current) setChecked({ userId, role: (data?.role as Role) ?? null });
      });
    return () => {
      current = false;
    };
  }, [userId]);

  const roleKnown = !!userId && checked?.userId === userId;
  return {
    session: session ?? null,
    role: roleKnown ? checked.role : null,
    loading: session === undefined || (!!userId && !roleKnown),
  };
}

/** ISO → "2026-10-19T06:00" in Indian Standard Time (for <input type="datetime-local">). */
export function toIstInput(iso: string): string {
  const d = new Date(new Date(iso).getTime() + 5.5 * 3600 * 1000);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 16);
}
/** "2026-10-19T06:00" (IST) → ISO string, or null if it is not a full date. */
export function fromIstInput(v: string): string | null {
  const d = new Date(`${v}:00+05:30`);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

/**
 * Date & time box in Indian Standard Time. Half-typed or cleared dates stay in
 * the box and are never passed on; fieldsAreValid() then stops the save.
 */
export function IstDateInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (iso: string) => void;
}) {
  const [text, setText] = useState(() => toIstInput(value));
  useEffect(() => setText(toIstInput(value)), [value]);
  return (
    <input
      type="datetime-local"
      required
      min="2020-01-01T00:00"
      max="2099-12-31T23:59"
      className={inputCls}
      value={text}
      onChange={(e) => {
        setText(e.target.value);
        const iso = e.target.validity.valid ? fromIstInput(e.target.value) : null;
        if (iso) onChange(iso);
      }}
    />
  );
}

/** False, with the browser's own message on the box, if a date or number is not usable. */
export function fieldsAreValid(root: HTMLElement | null): boolean {
  return [...(root?.querySelectorAll("input") ?? [])].every((i) => i.reportValidity());
}

/** The saved row, plus anything typed while it was being saved. */
export function keepNewerEdits<T extends object>(saved: T, atSave: T, now: T): T {
  const out = { ...saved };
  for (const k of Object.keys(now) as (keyof T)[]) if (now[k] !== atSave[k]) out[k] = now[k];
  return out;
}

export const EMPTY_SLUG =
  "The web address (URL slug) is empty. Type one in English letters, e.g. learning-together.";
export const CHANGED_ELSEWHERE =
  "Not saved: this was changed in another tab or by someone else after you opened it. Your text is still here: copy what you changed, reload the page, and add it again.";

export function statusOf(a: { status: string; publish_at: string }) {
  if (a.status === "approved")
    return new Date(a.publish_at) <= new Date()
      ? { label: "Live", cls: "bg-emerald-100 text-emerald-900" }
      : { label: "Approved · Scheduled", cls: "bg-sky-100 text-sky-900" };
  if (a.status === "in_review")
    return { label: "Awaiting approval", cls: "bg-amber-100 text-amber-900" };
  return { label: "Draft", cls: "bg-zinc-100 text-zinc-700" };
}

export function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
/** For <input type="file">. Naming the types also makes iPhones send HEIC photos as JPEG. */
export const IMAGE_ACCEPT = IMAGE_TYPES.join(",");

// The same limits as the storage buckets (supabase/security-hardening.sql), checked
// here so that a huge or unreadable file is refused at once and never sent.
const MAX_MB = { "article-images": 5, resources: 25 } as const;

async function checkFile(bucket: keyof typeof MAX_MB, file: File) {
  const max = MAX_MB[bucket];
  if (bucket === "article-images" && !IMAGE_TYPES.includes(file.type))
    throw new Error("This kind of file can't be used. Please choose a JPG, PNG or WebP image.");
  if (file.size > max * 1024 * 1024)
    throw new Error(
      `This file is too large (${Math.ceil(file.size / 1024 / 1024).toLocaleString()} MB). The limit is ${max} MB.`,
    );
  if (bucket === "article-images") {
    try {
      (await createImageBitmap(file)).close();
    } catch {
      throw new Error("This image can't be read. It may be damaged. Please choose another one.");
    }
  } else {
    const start = await file
      .slice(0, 1024)
      .text()
      .catch(() => "");
    if (!start.includes("%PDF-")) throw new Error("This file is not a readable PDF.");
  }
}

export async function uploadFile(
  bucket: "article-images" | "resources",
  file: File,
  folder: string,
) {
  await checkFile(bucket, file);
  const safe = `${folder}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, "-")}`;
  const { error } = await supabase.storage.from(bucket).upload(safe, file, {
    upsert: false,
    contentType: file.type || undefined,
    cacheControl: "31536000",
  });
  if (error) throw error;
  return supabase.storage.from(bucket).getPublicUrl(safe).data.publicUrl;
}

export const inputCls =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none";

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-foreground/80">
        {label}
      </span>
      {hint && <span className="ml-2 text-xs text-muted-foreground">{hint}</span>}
      <div className="mt-1.5">{children}</div>
    </label>
  );
}

/** Opens the sign-in page once, remembering which page was asked for. */
function SignInFirst() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const asked = useRef(pathname).current;
  useEffect(() => {
    void navigate({ to: "/admin/login", search: { next: asked }, replace: true });
  }, [navigate, asked]);
  return null;
}

export function AdminGate({ children }: { children: (ctx: { role: Role }) => ReactNode }) {
  const { session, role, loading } = useEditor();
  const wasSignedIn = useRef(false);
  if (session) wasSignedIn.current = true;
  if (loading)
    return (
      <div className="container-editorial max-w-md py-20" aria-busy="true" aria-label="Loading">
        <div className="skeleton h-8 w-2/3" />
        <div className="skeleton mt-6 h-10 w-full" />
        <div className="skeleton mt-4 h-10 w-full" />
        <div className="skeleton mt-4 h-10 w-28" />
      </div>
    );

  // Signed out: nothing of the editorial desk is shown. After "Sign out" the
  // website opens; a link opened while signed out asks for the sign-in first and
  // then continues to the linked page.
  if (!session) return wasSignedIn.current ? <Navigate to="/" replace /> : <SignInFirst />;

  if (!role)
    return (
      <div className="container-editorial max-w-xl py-20 text-sm">
        <h1 className="font-serif text-2xl text-foreground">Not authorised yet</h1>
        <p className="mt-3 text-muted-foreground">
          This account is signed in but is not on the editors list. Ask the site administrator to
          add this user ID in Supabase (table <code>editors</code>):
        </p>
        <code className="mt-3 block rounded bg-secondary p-3">{session.user.id}</code>
        <button onClick={() => supabase.auth.signOut()} className="mt-6 text-primary underline">
          Sign out
        </button>
      </div>
    );

  return (
    <>
      {children({ role })}
      <Toaster />
    </>
  );
}

/* ---------------------------------------------------------------------------
   Undo toasts: a small message at the bottom of the screen with an "Undo"
   button, shown after a change that has already been applied.
   --------------------------------------------------------------------------- */

type Toast = { id: number; text: string; undo?: () => void };
let pushToast: ((t: Omit<Toast, "id">) => void) | null = null;

export function toast(text: string, undo?: () => void) {
  pushToast?.({ text, undo });
}

export function Toaster() {
  const [items, setItems] = useState<Toast[]>([]);
  useEffect(() => {
    pushToast = (t) => {
      const id = Date.now() + Math.random();
      setItems((xs) => [...xs, { ...t, id }]);
      setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== id)), 6000);
    };
    return () => {
      pushToast = null;
    };
  }, []);
  const dismiss = (id: number) => setItems((xs) => xs.filter((x) => x.id !== id));
  return (
    <div
      aria-live="polite"
      className="fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[70] flex flex-col items-center gap-2 px-4"
    >
      {items.map((t) => (
        <div
          key={t.id}
          role="status"
          className="flex items-center gap-4 rounded-lg bg-ink px-4 py-3 text-sm text-white shadow-xl"
        >
          <span>{t.text}</span>
          {t.undo && (
            <button
              onClick={() => {
                t.undo?.();
                dismiss(t.id);
              }}
              className="font-semibold text-[var(--primary)] underline underline-offset-2"
            >
              Undo
            </button>
          )}
          <button
            onClick={() => dismiss(t.id)}
            aria-label="Dismiss"
            className="text-white/60 hover:text-white"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}

/** Grey placeholder rows shown while the dashboard tables load. */
export function SkeletonRows({ rows = 4, cols = 6 }: { rows?: number; cols?: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, r) => (
        <tr key={r} className="border-t border-border" aria-hidden="true">
          {Array.from({ length: cols }).map((__, c) => (
            <td key={c} className="px-3 py-3">
              <div className="skeleton h-4" style={{ width: c === 3 ? "80%" : "60%" }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
