import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Spinner } from "@/components/site/Loaders";
import { supabase } from "@/integrations/supabase/client";
import { Field, inputCls, useEditor } from "../components/admin/admin-kit";

// Opened from the link in the "reset your password" email. Supabase signs the
// person in from that link, and this page then sets the new password.
// The full address of this page must be listed in Supabase → Authentication →
// URL Configuration → Redirect URLs.
export const Route = createFileRoute("/admin/reset-password")({
  ssr: false,
  head: () => ({
    meta: [{ title: "Choose a new password" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: ResetPassword,
});

const MIN_LENGTH = 12;

function ResetPassword() {
  const { session, loading } = useEditor();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  if (loading) return null;

  if (!session)
    return (
      <div className="container-editorial max-w-md py-20">
        <h1 className="font-serif text-3xl text-foreground">This link has expired</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Reset links work once and only for a short time. Ask for a new one on the sign-in page.
        </p>
        <Link to="/admin/login" className="mt-6 inline-block text-sm text-foreground underline">
          Go to sign-in
        </Link>
      </div>
    );

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== again) return setErr("The two passwords are not the same.");
    setErr(null);
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setErr(error.message);
    navigate({ to: "/admin", replace: true });
  };

  return (
    <div className="container-editorial max-w-md py-20">
      <h1 className="font-serif text-3xl text-foreground">Choose a new password</h1>
      <p className="mt-2 text-sm text-muted-foreground">For {session.user.email}</p>
      <form className="mt-6 space-y-4" onSubmit={submit}>
        <Field label="New password" hint={`at least ${MIN_LENGTH} characters`}>
          <input
            className={inputCls}
            type="password"
            required
            minLength={MIN_LENGTH}
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </Field>
        <Field label="Repeat the new password">
          <input
            className={inputCls}
            type="password"
            required
            autoComplete="new-password"
            value={again}
            onChange={(e) => setAgain(e.target.value)}
          />
        </Field>
        {err && (
          <p className="text-sm text-destructive" role="alert">
            {err}
          </p>
        )}
        <button
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-70"
        >
          {busy && <Spinner />}
          Save new password
        </button>
      </form>
    </div>
  );
}
