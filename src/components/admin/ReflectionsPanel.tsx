// Editorial Desk → Friday Reflection list (used on /admin).
import { Link, useNavigate } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, ExternalLink, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { formatReflectionDate, nextFridayIst } from "@/lib/reflections-db";
import { absoluteUrl } from "@/lib/site";
import { SkeletonRows, slugify, statusOf } from "./admin-kit";

type Row = {
  id: string;
  slug: string;
  title: string;
  status: string;
  publish_at: string;
  preview_token: string;
};

export function ReflectionsPanel() {
  const [rows, setRows] = useState<Row[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [missing, setMissing] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const navigate = useNavigate();

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("reflections")
      .select("id,slug,title,status,publish_at,preview_token")
      .order("publish_at", { ascending: false });
    setMissing(!!error);
    setRows((data as Row[]) ?? []);
    setLoaded(true);
  }, []);
  useEffect(() => void load(), [load]);

  const previewUrl = (r: Row) =>
    absoluteUrl(`/friday-reflection/${r.slug}?preview=${r.preview_token}`);

  // Same double-click protection as "New article".
  const creating = useRef<string | null>(null);
  const newReflection = async () => {
    if (creating.current) return;
    const id = crypto.randomUUID();
    creating.current = id;
    // The Friday after the latest one (or the coming Friday), 06:00 IST.
    const latest = rows[0];
    const base = latest ? new Date(new Date(latest.publish_at).getTime() + 864e5) : new Date();
    const title = "Untitled reflection";
    const { data, error } = await supabase
      .from("reflections")
      .insert({
        id,
        title,
        slug: `${slugify(title)}-${Date.now()}`,
        publish_at: nextFridayIst(base < new Date() ? new Date() : base),
        hashtags: ["FridayReflection"],
      })
      .select("id")
      .single();
    creating.current = null;
    if (error) return alert(error.message);
    navigate({ to: "/admin/reflections/$id", params: { id: data.id } });
  };

  return (
    <section className="mt-14">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl text-foreground">Friday Reflection</h2>
          <p className="mt-1 max-w-3xl text-sm text-muted-foreground">
            Goes live at 6:00 am IST on Friday once the Editor approves it: on{" "}
            <code>/friday-reflection</code>, on the homepage and in the sitemap.
          </p>
        </div>
        <button
          onClick={newReflection}
          disabled={missing || !loaded}
          className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
        >
          <Plus className="h-4 w-4" /> New reflection
        </button>
      </div>

      {missing ? (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950">
          The reflections table doesn't exist yet. Run <code>supabase/friday-reflections.sql</code>{" "}
          in Supabase → SQL Editor, then reload this page.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th className="px-3 py-2">Friday</th>
                <th className="px-3 py-2">Title</th>
                <th className="px-3 py-2">Status</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {!loaded && <SkeletonRows cols={4} rows={2} />}
              {rows.map((r) => {
                const st = statusOf(r);
                return (
                  <tr key={r.id} className="border-t border-border">
                    <td className="whitespace-nowrap px-3 py-2">
                      {formatReflectionDate(r.publish_at)}
                    </td>
                    <td className="px-3 py-2">
                      <Link
                        to="/admin/reflections/$id"
                        params={{ id: r.id }}
                        className="font-medium text-foreground hover:text-primary"
                      >
                        {r.title}
                      </Link>
                    </td>
                    <td className="px-3 py-2">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${st.cls}`}>
                        {st.label}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2 text-right">
                      <button
                        onClick={async () => {
                          await navigator.clipboard.writeText(previewUrl(r));
                          setCopied(r.id);
                          setTimeout(() => setCopied(null), 1500);
                        }}
                        className="inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        <Copy className="h-3.5 w-3.5" />{" "}
                        {copied === r.id ? "Copied" : "Preview link"}
                      </button>
                      <a
                        href={previewUrl(r)}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-3 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Open
                      </a>
                    </td>
                  </tr>
                );
              })}
              {loaded && rows.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-3 py-3 text-sm text-muted-foreground">
                    No reflections yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
