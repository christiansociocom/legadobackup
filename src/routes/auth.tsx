import { createFileRoute, useNavigate, Link, redirect } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { PageShell } from "@/components/site/PageShell";

const searchSchema = z.object({ redirect: z.string().optional() });

export const Route = createFileRoute("/auth")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Sign In · Tulia Group" },
      { name: "description", content: "Sign in to manage your Tulia journey, bookings, and concierge conversations." },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  beforeLoad: async ({ search }) => {
    if (typeof window === "undefined") return;
    const { data } = await supabase.auth.getSession();
    if (data.session) throw redirect({ href: search.redirect ?? "/account" });
  },
  component: AuthPage,
});

const credSchema = z.object({
  email: z.string().trim().email("Enter a valid email").max(255),
  password: z.string().min(8, "Min 8 characters").max(128),
  fullName: z.string().trim().min(1).max(120).optional(),
});

function AuthPage() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      if (s) {
        const dest = search.redirect ?? "/account";
        window.location.href = dest;
      }
    });
    return () => sub.subscription.unsubscribe();
  }, [navigate, search.redirect]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    const parsed = credSchema.safeParse({ email, password, fullName: mode === "signup" ? fullName : undefined });
    if (!parsed.success) { setErr(parsed.error.issues[0].message); return; }
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email, password,
          options: {
            emailRedirectTo: `${window.location.origin}/account`,
            data: { full_name: fullName },
          },
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Authentication failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PageShell>
      <section className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20 bg-sand/30">
        <div className="w-full max-w-md bg-ivory shadow-editorial p-12 border border-charcoal/5">
          <p className="eyebrow text-bronze mb-3">{mode === "signin" ? "Welcome Back" : "Begin Your Journey"}</p>
          <h1 className="font-serif text-4xl italic mb-8">
            {mode === "signin" ? "Karibu." : "Karibu sana."}
          </h1>

          <form onSubmit={submit} className="space-y-5">
            {mode === "signup" && (
              <Field label="Full name">
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} className="auth-input" required />
              </Field>
            )}
            <Field label="Email">
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" required />
            </Field>
            <Field label="Password">
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="auth-input" required minLength={8} />
            </Field>
            {err && <p className="text-sm text-destructive">{err}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-olive text-ivory py-4 eyebrow hover:bg-charcoal transition-colors disabled:opacity-50">
              {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="mt-8 text-sm text-charcoal/60 text-center">
            {mode === "signin" ? "New to Tulia?" : "Already with us?"}{" "}
            <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")} className="text-bronze underline-offset-4 hover:underline">
              {mode === "signin" ? "Create an account" : "Sign in"}
            </button>
          </p>
          <Link to="/" className="block mt-6 text-center eyebrow text-charcoal/40 hover:text-bronze">← Return Home</Link>
        </div>
      </section>
      <style>{`.auth-input{width:100%;padding:.9rem 1rem;border:1px solid rgba(45,45,45,.15);background:transparent;font-size:.95rem;outline:none;transition:border-color .2s}.auth-input:focus{border-color:var(--bronze,#a07a3a)}`}</style>
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow text-charcoal/50 mb-2 block">{label}</span>
      {children}
    </label>
  );
}
