"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Glass card with a thin gradient border, used by every sign in and recovery screen. */
export function AuthCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <section className={cn("relative w-full rounded-[1.4rem] p-px", className)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 rounded-[1.4rem] bg-gradient-to-br from-cyan-400/50 via-white/[.06] to-violet-500/40" />
      <div className="relative rounded-[calc(1.4rem-1px)] bg-[#060b17]/80 p-6 shadow-[0_30px_80px_-20px_rgb(0_0_0/.7)] backdrop-blur-2xl sm:p-8">{children}</div>
    </section>
  );
}

export const authInputClass =
  "h-11 w-full rounded-xl border border-white/10 bg-white/[.03] px-3.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-white/20 focus:border-cyan-400/60 focus:bg-white/[.05] focus:ring-4 focus:ring-cyan-400/10 disabled:opacity-60";

export function AuthEyebrow({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.2em] text-cyan-300 [&_svg]:h-3.5 [&_svg]:w-3.5">{icon}{children}</p>;
}

export function VyomrixMark({ className }: { className?: string }) {
  return (
    <span className={cn("relative grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-violet-600 shadow-[0_0_30px_-4px_rgb(34_211_238/.7)]", className)}>
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6l-8-3Z" />
        <path d="m8.5 11.5 3.5 3.5 4-6" />
      </svg>
    </span>
  );
}

const FEED = [
  { src: "Sysmon", text: "WINWORD.EXE started powershell.exe -enc", tag: "Office spawning a script interpreter", tone: "high" },
  { src: "Sigma", text: "base64offset match on DownloadString", tag: "Encoded PowerShell download cradle", tone: "critical" },
  { src: "Intel", text: "win-endpoint-01 contacted 192.0.2.44:8443", tag: "Known C2 infrastructure", tone: "high" },
  { src: "WAF", text: "942100 UNION SELECT from 203.0.113.77", tag: "Blocked, anomaly score 15", tone: "blocked" },
  { src: "Correlation", text: "31 failed SSH logons, then one success", tag: "Brute force followed by logon", tone: "critical" },
  { src: "Response", text: "win-endpoint-01 isolated by analyst", tag: "Lateral movement prevented", tone: "ok" },
] as const;

const TONE: Record<string, string> = {
  critical: "border-rose-400/30 bg-rose-400/10 text-rose-300",
  high: "border-orange-400/30 bg-orange-400/10 text-orange-300",
  blocked: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  ok: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};
const DOT: Record<string, string> = { critical: "bg-rose-400", high: "bg-orange-400", blocked: "bg-sky-400", ok: "bg-emerald-400" };

/** A scripted preview of what the console shows. Purely illustrative, so it never starts the real engine. */
export function DetectionFeed() {
  const [tick, setTick] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), 2200);
    return () => clearInterval(t);
  }, []);
  const rows = [0, 1, 2, 3].map((k) => ({ key: tick - k, item: FEED[(((tick - k) % FEED.length) + FEED.length) % FEED.length] }));
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[.02] backdrop-blur-xl">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <p className="flex items-center gap-2 text-xs font-semibold text-slate-200"><span className="live-dot" />Detection pipeline</p>
        <p className="font-mono text-[10.5px] text-slate-500">39 rules · CRS WAF · intel</p>
      </div>
      <ul className="divide-y divide-white/[.06]" aria-label="Example detections">
        {rows.map(({ key, item }, i) => (
          <li key={key} className={cn("flex items-center gap-3 px-4 py-2.5", i === 0 && "row-in")} style={{ opacity: 1 - i * 0.18 }}>
            <span className={cn("h-2 w-2 shrink-0 rounded-full", DOT[item.tone])} />
            <span className="w-[74px] shrink-0 font-mono text-[10.5px] uppercase tracking-wider text-slate-500">{item.src}</span>
            <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-slate-300">{item.text}</span>
            <span className={cn("hidden shrink-0 rounded-md border px-2 py-0.5 text-[10.5px] font-medium xl:inline", TONE[item.tone])}>{item.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
