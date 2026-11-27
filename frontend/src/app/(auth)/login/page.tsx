"use client";

import { useState, useTransition } from "react";
import { AlertCircle, ArrowRight, Eye, EyeOff, LockKeyhole, Mail, Sparkles } from "lucide-react";
import { authApi } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { AuthCard, AuthEyebrow, authInputClass } from "@/components/auth/auth-ui";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const emailValue = String(formData.get("email") ?? "").trim();
    const passwordValue = String(formData.get("password") ?? "");
    if (!emailValue || !passwordValue) {
      setError("Enter your work email and password.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setError("Enter a valid work email address.");
      return;
    }
    const params = new URLSearchParams();
    params.append("email", emailValue);
    params.append("password", passwordValue);

    // Return to the page the user originally asked for, internal paths only.
    const from = new URLSearchParams(window.location.search).get("from");
    const destination = from && from.startsWith("/") && !from.startsWith("//") && !from.startsWith("/login") ? from : "/";

    startTransition(async () => {
      try {
        await authApi.login(params);
        router.push(destination);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Invalid credentials");
      }
    });
  };

  return (
    <AuthCard>
      <AuthEyebrow icon={<Sparkles />}>Recruiter access</AuthEyebrow>
      <h1 className="mt-4 text-[2rem] font-semibold leading-[1.1] tracking-[-0.01em] text-white">See it working in two minutes</h1>
      <p className="mt-2 text-sm leading-6 text-slate-400">No account needed. Launch an attack, watch the rules catch each step and contain the incident yourself.</p>
      <form action="/demo-login" method="post" className="mt-6">
        <button type="submit" className="group relative inline-flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-gradient-to-r from-cyan-400 via-sky-500 to-violet-500 text-[15px] font-semibold text-slate-950 shadow-[0_12px_40px_-12px_rgb(34_211_238/.8)] transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400/30">
          <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          <span className="relative">Open recruiter demo</span>
          <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>
      </form>
      <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] uppercase tracking-[.18em] text-slate-500">
        <span>30 min session</span><span className="h-1 w-1 rounded-full bg-cyan-400/60" /><span>Synthetic data</span><span className="h-1 w-1 rounded-full bg-cyan-400/60" /><span>Stays in your tab</span>
      </p>

      <div className="my-9 flex items-center gap-3 font-mono text-[10.5px] font-medium uppercase tracking-[.28em] text-slate-500">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
        Owner sign in
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
      </div>

      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        {error && (
          <div role="alert" className="flex gap-3 rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-sm text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {error}
          </div>
        )}
        <div className="space-y-1.5">
          <label htmlFor="email" className="text-[13px] font-medium text-slate-300">Work email</label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
            <input id="email" name="email" type="email" autoComplete="email" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} required disabled={isPending} className={`${authInputClass} pl-10`} />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-[13px] font-medium text-slate-300">Password</label>
            <Link href="/forgot-password" className="text-xs font-medium text-cyan-300 hover:text-cyan-200 hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <LockKeyhole className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
            <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required disabled={isPending} className={`${authInputClass} pl-10 pr-11`} />
            <button type="button" className="absolute right-1.5 top-1.5 grid h-8 w-8 place-items-center rounded-lg text-slate-400 hover:bg-white/5 hover:text-slate-200" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <button type="submit" disabled={isPending} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-transparent text-sm font-semibold text-slate-100 transition hover:border-cyan-400/40 hover:bg-white/[.07] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-400/20 disabled:opacity-60">
          {isPending ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </AuthCard>
  );
}
