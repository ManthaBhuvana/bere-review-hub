import { createFileRoute, Link, Navigate } from "@tanstack/react-router";
import { useState } from "react";
import { Spinner } from "@/components/site/Loaders";
import { supabase } from "@/integrations/supabase/client";
import { Field, inputCls, useEditor } from "../components/admin/admin-kit";

// Only pages of the Editorial Desk itself, never another website.
const NEXT = /^\/admin\/(articles|reflections)\/[0-9a-f-]{36}$/i;

export const Route = createFileRoute("/admin/login")({
  validateSearch: (s: Record<string, unknown>): { next?: string } => ({
    next: typeof s.next === "string" && NEXT.test(s.next) ? s.next : undefined,
  }),
  ssr: false,
  head: () => ({
    meta: [{ title: "Editorial sign-in" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: Login,
});

function Login() {
  const { session, loading } = useEditor();
  const { next } = Route.useSearch();
  const [mode, setMode] = useState<"sign-in" | "forgot">("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);

  if (loading) return null;
  if (session) return <Navigate to={(next ?? "/admin") as "/admin"} replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    if (mode === "sign-in") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setErr(error.message);
    } else {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/admin/reset-password`,
      });
      if (error) setErr(error.message);
      else setSent(true);
    }
    setBusy(false);
  };

  const forgot = mode === "forgot";
  return (
    <div className="container-editorial max-w-md py-20">
      <h1 className="font-serif text-3xl text-foreground">
        {forgot ? "Reset your password" : "Editorial sign-in"}
      </h1>
      {sent ? (
        <p className="mt-6 text-sm text-muted-foreground" role="status">
          If this address has an account, a reset link is on its way. Open it on this device. It can
          take a few minutes; check your spam folder too.
        </p>
      ) : (
        <form className="mt-6 space-y-4" onSubmit={submit}>
          <Field label="Email">
            <input
              className={inputCls}
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Field>
          {!forgot && (
            <Field label="Password">
              <input
                className={inputCls}
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </Field>
          )}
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
            {forgot ? "Send reset link" : "Sign in"}
          </button>
        </form>
      )}
      <button
        type="button"
        onClick={() => {
          setMode(forgot ? "sign-in" : "forgot");
          setErr(null);
          setSent(false);
        }}
        className="mt-6 block text-sm text-foreground underline underline-offset-4"
      >
        {forgot ? "Back to sign-in" : "Forgot password?"}
      </button>
      <Link to="/" className="mt-3 block text-sm text-muted-foreground underline">
        Back to the website
      </Link>
    </div>
  );
}
