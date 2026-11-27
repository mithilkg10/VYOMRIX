import Link from "next/link";
import { ArrowLeft, KeyRound } from "lucide-react";
import { HOSTED_RESET_MESSAGE } from "@/lib/hosting";
import { AuthCard } from "@/components/auth/auth-ui";

export function HostedRecoveryNotice() {
  return (
    <AuthCard>
      <div className="space-y-6">
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[.16em] text-cyan-300">
            <KeyRound className="h-4 w-4" /> Account recovery
          </div>
          <h1 className="text-[1.7rem] font-semibold tracking-tight text-white">Password reset</h1>
          <p className="text-sm leading-6 text-slate-400">{HOSTED_RESET_MESSAGE}</p>
        </div>
        <Link href="/login" className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md border border-white/15 bg-white/[.04] text-slate-100 hover:border-cyan-400/40 text-sm font-medium transition-colors hover:bg-muted">
          <ArrowLeft className="h-4 w-4" /> Back to sign in
        </Link>
      </div>
    </AuthCard>
  );
}
