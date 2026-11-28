"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Crosshair, Fingerprint, Lock, Radar, Satellite, Shield, ShieldCheck, Wifi } from "lucide-react";
import { cn } from "@/lib/utils";
import { WorldSignals } from "@/components/console/world-map";

export { VyomrixMark, VyomrixWordmark } from "@/components/brand";

/** Frameless content block for the sign in and recovery screens. No panel behind it. */
export function AuthCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("relative w-full", className)}>{children}</section>;
}

export const authInputClass =
  "h-11 w-full rounded-lg border border-white/12 bg-transparent px-3.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-500 hover:border-white/25 focus:border-cyan-400/70 focus:ring-4 focus:ring-cyan-400/10 disabled:opacity-60";

export function AuthEyebrow({ icon, children }: { icon?: ReactNode; children: ReactNode }) {
  return <p className="flex items-center gap-2 font-mono text-[10.5px] font-medium uppercase tracking-[.28em] text-cyan-300 [&_svg]:h-3.5 [&_svg]:w-3.5">{icon}{children}</p>;
}

const FEED = [
  { src: "SYSMON", text: "WINWORD.EXE started powershell.exe -enc", tag: "Office spawning a shell", tone: "high" },
  { src: "SIGMA", text: "base64offset match on DownloadString", tag: "Encoded download cradle", tone: "critical" },
  { src: "INTEL", text: "win-endpoint-01 contacted 192.0.2.44:8443", tag: "Known C2 server", tone: "high" },
  { src: "WAF", text: "942100 UNION SELECT from 203.0.113.77", tag: "Blocked, score 15", tone: "blocked" },
  { src: "CORREL", text: "31 failed SSH logons, then one success", tag: "Brute force then logon", tone: "critical" },
  { src: "RESPONSE", text: "win-endpoint-01 isolated by analyst", tag: "Lateral movement stopped", tone: "ok" },
] as const;

const TONE: Record<string, string> = { critical: "text-rose-300", high: "text-orange-300", blocked: "text-sky-300", ok: "text-emerald-300" };
const DOT: Record<string, string> = { critical: "bg-rose-400", high: "bg-orange-400", blocked: "bg-sky-400", ok: "bg-emerald-400" };

/** Scripted preview of the console's detections. Illustrative only; it never starts the real engine. */
export function DetectionFeed() {
  const [tick, setTick] = useState(3);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), 2200);
    return () => clearInterval(t);
  }, []);
  const rows = [0, 1, 2, 3].map((k) => ({ key: tick - k, item: FEED[(((tick - k) % FEED.length) + FEED.length) % FEED.length] }));
  return (
    <div className="border-l border-cyan-400/30 pl-5">
      <p className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[.24em] text-slate-400"><span className="live-dot" />Live pipeline · 39 rules · WAF · intel</p>
      <ul className="mt-3 space-y-2.5" aria-label="Example detections">
        {rows.map(({ key, item }, i) => (
          <li key={key} className={cn("flex items-baseline gap-3", i === 0 && "vx-feed-in")} style={{ opacity: 1 - i * 0.22 }}>
            <span className={cn("h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full", DOT[item.tone])} />
            <span className="w-[68px] shrink-0 font-mono text-[10px] tracking-wider text-slate-500">{item.src}</span>
            <span className="min-w-0 flex-1 truncate font-mono text-[12px] text-slate-300">{item.text}</span>
            <span className={cn("hidden shrink-0 text-[11px] font-medium xl:inline", TONE[item.tone])}>{item.tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const FLOATERS = [
  { Icon: Shield, cls: "left-[4%] top-[12%] h-14 w-14", delay: "0s", rot: "-12deg" },
  { Icon: Radar, cls: "left-[38%] top-[6%] h-10 w-10", delay: "1.2s", rot: "8deg" },
  { Icon: Satellite, cls: "right-[6%] top-[9%] h-12 w-12", delay: "2.4s", rot: "18deg" },
  { Icon: Fingerprint, cls: "right-[3%] top-[52%] h-12 w-12", delay: "0.6s", rot: "-6deg" },
  { Icon: Crosshair, cls: "left-[46%] bottom-[8%] h-10 w-10", delay: "3s", rot: "0deg" },
  { Icon: Lock, cls: "left-[7%] bottom-[10%] h-11 w-11", delay: "1.8s", rot: "10deg" },
  { Icon: ShieldCheck, cls: "right-[22%] bottom-[5%] h-9 w-9", delay: "4s", rot: "-14deg" },
  { Icon: Wifi, cls: "left-[24%] top-[44%] h-8 w-8", delay: "2s", rot: "6deg" },
];

const BLIPS = [
  { x: 62, y: 30, d: "0s" }, { x: 72, y: 58, d: "1.4s" }, { x: 48, y: 66, d: "2.6s" }, { x: 30, y: 38, d: "3.3s" }, { x: 56, y: 44, d: "0.8s" }, { x: 40, y: 76, d: "4.1s" },
];

/** Animated backdrop: radar sweep, contacts appearing, a scan line and drifting defence icons. */
export function AuthBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-cyan-500/[.10] blur-[120px]" />
      <div className="absolute -bottom-48 right-[-10rem] h-[38rem] w-[38rem] rounded-full bg-violet-600/[.12] blur-[130px]" />
      <div className="absolute inset-0 [background-image:linear-gradient(rgb(148_197_255/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(148_197_255/.04)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]" />

      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center text-cyan-300 lg:[mask-image:linear-gradient(to_right,black_0%,black_52%,transparent_78%)]">
        <WorldSignals className="w-[190vw] max-w-none opacity-40 sm:w-[140vw] lg:w-[min(94vw,1500px)]" />
      </div>

      <svg className="absolute left-1/2 top-1/2 h-[min(120vh,1100px)] w-[min(120vh,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-40 lg:left-[34%]" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="vxSweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#22d3ee" stopOpacity="0" /><stop offset="1" stopColor="#22d3ee" stopOpacity=".16" /></linearGradient>
        </defs>
        {[12, 22, 32, 42, 49].map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#7dd3fc" strokeOpacity=".07" strokeWidth=".15" />)}
        <line x1="1" y1="50" x2="99" y2="50" stroke="#7dd3fc" strokeOpacity=".05" strokeWidth=".15" />
        <line x1="50" y1="1" x2="50" y2="99" stroke="#7dd3fc" strokeOpacity=".05" strokeWidth=".15" />
        <g className="vx-sweep" style={{ transformOrigin: "50px 50px" }}>
          <path d="M50 50 L99 50 A49 49 0 0 0 89.6 21.2 Z" fill="url(#vxSweep)" />
          <line x1="50" y1="50" x2="99" y2="50" stroke="#67e8f9" strokeOpacity=".35" strokeWidth=".2" />
        </g>
        {BLIPS.map((b, i) => (
          <g key={i} className="vx-blip" style={{ animationDelay: b.d, transformOrigin: `${b.x}px ${b.y}px` }}>
            <circle cx={b.x} cy={b.y} r=".55" fill="#67e8f9" />
            <circle cx={b.x} cy={b.y} r="1.6" fill="none" stroke="#67e8f9" strokeOpacity=".5" strokeWidth=".15" />
          </g>
        ))}
      </svg>

      <div className="vx-scan absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent" />

      {FLOATERS.map(({ Icon, cls, delay, rot }, i) => (
        <div key={i} className={cn("vx-float absolute", cls)} style={{ animationDelay: delay, ["--vx-rot" as string]: rot }}>
          <Icon className="h-full w-full text-cyan-200/[.13] drop-shadow-[0_0_18px_rgba(34,211,238,0.25)]" strokeWidth={1.1} />
        </div>
      ))}
    </div>
  );
}
