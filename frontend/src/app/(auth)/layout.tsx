import { Crosshair, FlaskConical, Radar, ShieldCheck } from "lucide-react";
import { AuthBackground, DetectionFeed } from "@/components/auth/auth-ui";
import { VyomrixWordmark } from "@/components/brand";

const POINTS = [
  { icon: FlaskConical, title: "SIEM engine", text: "Log ingestion, 39 Sigma rules, correlation and hunting." },
  { icon: Crosshair, title: "Attack Lab", text: "Phishing, web and SSH attacks you can launch and stop." },
  { icon: Radar, title: "SOC workflow", text: "Triage, investigate, isolate, block and report." },
];

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark relative min-h-dvh overflow-hidden bg-[#02050d] text-slate-100">
      <AuthBackground />

      <div className="relative mx-auto grid min-h-dvh w-full max-w-7xl items-center gap-12 px-6 py-10 sm:px-10 lg:grid-cols-[1.2fr_1px_minmax(0,25rem)] lg:gap-16 lg:px-12">
        <aside className="hidden lg:block">
          <VyomrixWordmark className="text-white" descriptor="SOC platform · built in SIEM engine" />
          <p className="mt-14 font-mono text-[11px] uppercase tracking-[.3em] text-cyan-300/80">SOC platform · SIEM engine</p>
          <p className="mt-4 max-w-xl text-[2.75rem] font-semibold leading-[1.06] tracking-[-0.02em] text-white">
            Detect, investigate
            <br />
            and contain,{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400 bg-clip-text text-transparent">in real time.</span>
          </p>
          <p className="mt-5 max-w-lg text-[15px] leading-7 text-slate-400">
            A SOC platform with its own SIEM engine underneath: log ingestion, Sigma detection, correlation and hunting, then triage, response and reporting. The telemetry is simulated. Every detection and decision is real.
          </p>
          <div className="mt-10 max-w-xl"><DetectionFeed /></div>
          <ul className="mt-12 grid max-w-xl grid-cols-3 gap-8">
            {POINTS.map((p) => (
              <li key={p.title}>
                <p.icon className="h-5 w-5 text-cyan-300" strokeWidth={1.5} />
                <p className="mt-3 text-[13px] font-semibold tracking-wide text-slate-100">{p.title}</p>
                <p className="mt-1 text-[12.5px] leading-5 text-slate-400">{p.text}</p>
              </li>
            ))}
          </ul>
        </aside>

        <div aria-hidden className="hidden h-[70%] w-px self-center bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block" />

        <main className="mx-auto w-full max-w-md lg:mx-0">
          <VyomrixWordmark className="mb-12 text-white lg:hidden" />
          {children}
          <p className="mt-10 flex items-center gap-2 text-[11.5px] text-slate-500">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Signed HttpOnly sessions. No credentials are stored in the browser.
          </p>
        </main>
      </div>
    </div>
  );
}
