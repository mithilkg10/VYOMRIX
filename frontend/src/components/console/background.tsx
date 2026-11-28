import { Crosshair, Fingerprint, Lock, Radar, Satellite, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { WorldSignals } from "./world-map";

const FLOATERS = [
  { Icon: Shield, cls: "left-[22%] top-[14%] h-12 w-12", delay: "0s", rot: "-12deg" },
  { Icon: Satellite, cls: "right-[5%] top-[18%] h-11 w-11", delay: "2.4s", rot: "18deg" },
  { Icon: Fingerprint, cls: "right-[9%] top-[64%] h-11 w-11", delay: "0.8s", rot: "-6deg" },
  { Icon: Radar, cls: "left-[48%] top-[42%] h-9 w-9", delay: "1.6s", rot: "8deg" },
  { Icon: Lock, cls: "left-[26%] bottom-[9%] h-10 w-10", delay: "3.2s", rot: "10deg" },
  { Icon: Crosshair, cls: "right-[34%] bottom-[6%] h-9 w-9", delay: "4s", rot: "0deg" },
];

const BLIPS = [
  { x: 62, y: 30, d: "0s" }, { x: 72, y: 58, d: "1.4s" }, { x: 48, y: 66, d: "2.6s" }, { x: 30, y: 38, d: "3.3s" }, { x: 56, y: 44, d: "0.8s" }, { x: 40, y: 72, d: "4.1s" },
];

/**
 * Fixed backdrop for the console, the same visual language as the sign in screen:
 * radar sweep, blinking contacts, a scan line and drifting defence icons. It sits
 * behind the glass panels and uses currentColor so it adapts to light and dark.
 */
export function ConsoleBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden text-sky-700 dark:text-cyan-300">
      <div className="absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-cyan-400/[.10] blur-[120px] dark:bg-cyan-500/[.09]" />
      <div className="absolute -bottom-48 right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-violet-400/[.10] blur-[130px] dark:bg-violet-600/[.11]" />
      <div className="absolute inset-0 opacity-70 [background-image:linear-gradient(rgb(var(--grid)/.06)_1px,transparent_1px),linear-gradient(90deg,rgb(var(--grid)/.06)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_60%_40%,black_25%,transparent_80%)]" />

      <div className="absolute inset-x-0 top-[18vh] flex justify-center md:top-[14vh] lg:left-[260px]">
        <WorldSignals className="w-[175vw] max-w-none opacity-80 dark:opacity-100 sm:w-[130vw] md:w-[100vw] lg:w-[min(calc(100vw-320px),1400px)]" />
      </div>

      <svg className="absolute right-[-30vmax] top-[-12vmax] h-[110vmax] w-[110vmax] opacity-30 dark:opacity-40 md:right-[-22vmax] lg:right-[-14vmax]" viewBox="0 0 100 100">
        <defs>
          <linearGradient id="cxSweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="currentColor" stopOpacity="0" /><stop offset="1" stopColor="currentColor" stopOpacity=".12" /></linearGradient>
        </defs>
        {[10, 19, 28, 37, 46].map((r) => <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="currentColor" strokeOpacity=".09" strokeWidth=".12" />)}
        <line x1="2" y1="50" x2="98" y2="50" stroke="currentColor" strokeOpacity=".06" strokeWidth=".12" />
        <line x1="50" y1="2" x2="50" y2="98" stroke="currentColor" strokeOpacity=".06" strokeWidth=".12" />
        <g className="vx-sweep" style={{ transformOrigin: "50px 50px" }}>
          <path d="M50 50 L96 50 A46 46 0 0 0 87.2 23 Z" fill="url(#cxSweep)" />
          <line x1="50" y1="50" x2="96" y2="50" stroke="currentColor" strokeOpacity=".3" strokeWidth=".15" />
        </g>
        {BLIPS.map((b, i) => (
          <g key={i} className="vx-blip" style={{ animationDelay: b.d, transformOrigin: `${b.x}px ${b.y}px` }}>
            <circle cx={b.x} cy={b.y} r=".45" fill="currentColor" />
            <circle cx={b.x} cy={b.y} r="1.3" fill="none" stroke="currentColor" strokeOpacity=".45" strokeWidth=".12" />
          </g>
        ))}
      </svg>

      <div className="vx-scan absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-20" />

      {FLOATERS.map(({ Icon, cls, delay, rot }, i) => (
        <div key={i} className={cn("vx-float absolute hidden md:block", cls)} style={{ animationDelay: delay, ["--vx-rot" as string]: rot }}>
          <Icon className="h-full w-full opacity-[.10] dark:opacity-[.12]" strokeWidth={1.1} />
        </div>
      ))}
    </div>
  );
}
