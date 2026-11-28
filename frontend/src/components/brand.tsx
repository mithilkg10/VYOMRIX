import { cn } from "@/lib/utils";

/**
 * VYOMRIX mark: a sharp chevron V with a sensor diamond above it ("vyom" is sky).
 * Flat and monochrome so it reads at any size, with the diamond as the only accent.
 */
export function VyomrixMark({ className, accent = "#22d3ee" }: { className?: string; accent?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-8 w-8 shrink-0", className)} aria-hidden="true">
      <path d="M2 6.5h7.2L16 21.2 22.8 6.5H30L17.6 29h-3.2Z" fill="currentColor" />
      <path d="M16 3.2 19.1 6.3 16 9.4 12.9 6.3Z" fill={accent} />
    </svg>
  );
}

/** Wordmark with wide tracking, a hairline divider and a monospace descriptor. */
export function VyomrixWordmark({ className, compact = false, descriptor = "SOC platform · SIEM engine" }: { className?: string; compact?: boolean; descriptor?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-current", className)}>
      <VyomrixMark className={compact ? "h-6 w-6" : "h-8 w-8"} />
      <span className="flex flex-col leading-none">
        <span className={cn("font-semibold tracking-[.42em]", compact ? "text-[13px]" : "text-[17px]")}>VYOMRIX</span>
        {!compact && <span className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[.28em] opacity-55">{descriptor}</span>}
      </span>
    </span>
  );
}
