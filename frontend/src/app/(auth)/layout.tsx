import { Crosshair, FlaskConical, Radar, ShieldCheck } from "lucide-react";
import { DetectionFeed, VyomrixMark } from "@/components/auth/auth-ui";

const POINTS = [
  { icon: FlaskConical, title: "Sigma engine built from scratch", text: "39 rules with correlation, compiled and run live in the browser." },
  { icon: Crosshair, title: "Attack Lab", text: "Launch phishing, web and SSH attacks and watch each step get caught." },
  { icon: Radar, title: "Full response loop", text: "Investigate, isolate, block and report from one console." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark relative min-h-dvh overflow-hidden bg-[#030712] text-slate-100">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-cyan-500/[.13] blur-[120px]" />
        <div className="absolute -bottom-48 right-[-10rem] h-[38rem] w-[38rem] rounded-full bg-violet-600/[.14] blur-[130px]" />
        <div className="absolute inset-0 [background-image:linear-gradient(rgb(148_197_255/.05)_1px,transparent_1px),linear-gradient(90deg,rgb(148_197_255/.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      </div>

      <div className="relative mx-auto grid min-h-dvh w-full max-w-7xl items-center gap-12 px-5 py-10 sm:px-8 lg:grid-cols-[1.15fr_minmax(0,27rem)] lg:gap-20 lg:px-12">
        <aside className="hidden lg:block">
          <div className="flex items-center gap-3">
            <VyomrixMark />
            <div>
              <p className="text-lg font-bold tracking-[.18em]">VYOMRIX</p>
              <p className="text-[10.5px] uppercase tracking-[.2em] text-slate-400">Detection and response platform</p>
            </div>
          </div>
          <p className="mt-10 max-w-xl text-[2.6rem] font-semibold leading-[1.1] tracking-tight">
            Detect, investigate and contain,{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">in real time.</span>
          </p>
          <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-400">
            A security operations console with a working detection pipeline underneath. The telemetry is simulated. The rules, correlation, WAF and response decisions are real.
          </p>
          <div className="mt-8 max-w-xl"><DetectionFeed /></div>
          <ul className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
            {POINTS.map((p) => (
              <li key={p.title}>
                <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-cyan-300"><p.icon className="h-4 w-4" /></span>
                <p className="mt-3 text-[13px] font-semibold text-slate-200">{p.title}</p>
                <p className="mt-1 text-[12.5px] leading-5 text-slate-400">{p.text}</p>
              </li>
            ))}
          </ul>
        </aside>

        <main className="mx-auto w-full max-w-md lg:mx-0">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <VyomrixMark className="h-10 w-10" />
            <div>
              <p className="font-bold tracking-[.18em]">VYOMRIX</p>
              <p className="text-[10px] uppercase tracking-[.2em] text-slate-400">Detection and response platform</p>
            </div>
          </div>
          {children}
          <p className="mt-6 flex items-center justify-center gap-2 text-[11.5px] text-slate-500 lg:justify-start">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Signed HttpOnly sessions. No credentials are stored in the browser.
          </p>
        </main>
      </div>
    </div>
  );
}
