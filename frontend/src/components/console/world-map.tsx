import { cn } from "@/lib/utils";
import { WORLD_BOUNDS, WORLD_DOTS, WORLD_H, WORLD_W } from "./world-dots";

const project = (lon: number, lat: number) => {
  const { lon0, lon1, lat0, lat1 } = WORLD_BOUNDS;
  return { x: ((lon - lon0) / (lon1 - lon0)) * WORLD_W, y: ((lat1 - lat) / (lat1 - lat0)) * WORLD_H };
};

/** The lab sits in the UK; signals originate from internet sources around the world. */
const TARGET = project(-1.5, 52.4);
const ORIGINS = [
  { lon: -74, lat: 40.7, d: 0 }, { lon: -122.4, lat: 37.8, d: 2.1 }, { lon: -46.6, lat: -23.5, d: 4.4 }, { lon: 3.4, lat: 6.5, d: 1.2 },
  { lon: 28, lat: -26.2, d: 5.6 }, { lon: 55.3, lat: 25.2, d: 3.1 }, { lon: 72.8, lat: 19, d: 0.7 }, { lon: 103.8, lat: 1.35, d: 6.3 },
  { lon: 139.7, lat: 35.7, d: 2.8 }, { lon: 151.2, lat: -33.9, d: 4.9 }, { lon: -99.1, lat: 19.4, d: 3.7 }, { lon: 8.7, lat: 50.1, d: 5.2 },
].map((o) => {
  const p = project(o.lon, o.lat);
  const mx = (p.x + TARGET.x) / 2;
  const dist = Math.hypot(TARGET.x - p.x, TARGET.y - p.y);
  const my = (p.y + TARGET.y) / 2 - dist * 0.32;
  return { ...p, d: o.d, path: `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${TARGET.x.toFixed(1)} ${TARGET.y.toFixed(1)}` };
});

/**
 * Static dotted world map with animated signals travelling from origin points to the lab.
 * Colours come from currentColor so the parent sets them for light and dark themes.
 */
export function WorldSignals({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} className={cn("block", className)} aria-hidden="true">
      <path d={WORLD_DOTS} stroke="currentColor" strokeOpacity=".32" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {ORIGINS.map((o, i) => (
        <g key={i}>
          <path d={o.path} fill="none" stroke="currentColor" strokeOpacity=".10" strokeWidth=".8" />
          <path d={o.path} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" pathLength={100} className="vx-arc" style={{ animationDelay: `${o.d}s` }} />
          <circle cx={o.x} cy={o.y} r="2.4" className="fill-rose-500" />
          <circle cx={o.x} cy={o.y} r="2.4" fill="none" className="vx-origin stroke-rose-500" strokeWidth="1" style={{ animationDelay: `${o.d}s`, transformOrigin: `${o.x}px ${o.y}px` }} />
        </g>
      ))}
      <circle cx={TARGET.x} cy={TARGET.y} r="3.2" fill="currentColor" />
      <circle cx={TARGET.x} cy={TARGET.y} r="3.2" fill="none" stroke="currentColor" strokeWidth="1" className="vx-target" style={{ transformOrigin: `${TARGET.x}px ${TARGET.y}px` }} />
      <circle cx={TARGET.x} cy={TARGET.y} r="3.2" fill="none" stroke="currentColor" strokeWidth="1" className="vx-target" style={{ animationDelay: "1.2s", transformOrigin: `${TARGET.x}px ${TARGET.y}px` }} />
    </svg>
  );
}
