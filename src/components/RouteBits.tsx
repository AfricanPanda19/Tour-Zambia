import type { Surface } from "@/data/roads";
import type { RouteLeg } from "@/lib/routing";
import { formatHours } from "@/lib/routing";

export const SURFACE_STYLE: Record<Surface, { label: string; color: string }> = {
  tar: { label: "Tar", color: "#1a7f3c" },
  gravel: { label: "Gravel", color: "#f07c12" },
  "4x4": { label: "4x4 track", color: "#8a5a1f" },
};

export function SurfaceBar({ bySurface }: { bySurface: Record<Surface, number> }) {
  const total = Object.values(bySurface).reduce((a, b) => a + b, 0) || 1;
  return (
    <div>
      <div className="flex h-2.5 overflow-hidden rounded-full bg-gray-100">
        {(Object.keys(bySurface) as Surface[]).map((s) => bySurface[s] > 0 && <div key={s} style={{ width: `${(bySurface[s] / total) * 100}%`, background: SURFACE_STYLE[s].color }} />)}
      </div>
      <div className="mt-2 flex flex-wrap gap-3 text-xs text-gray-600">
        {(Object.keys(bySurface) as Surface[]).map((s) => bySurface[s] > 0 && (
          <span key={s} className="flex items-center gap-1"><span className="h-2 w-2 rounded-full" style={{ background: SURFACE_STYLE[s].color }} />{SURFACE_STYLE[s].label} {bySurface[s]} km</span>
        ))}
      </div>
    </div>
  );
}

export function LegList({ legs }: { legs: RouteLeg[] }) {
  return (
    <ol className="relative space-y-3 border-l-2 border-dashed border-gray-200 pl-5">
      {legs.map((l, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white" style={{ background: SURFACE_STYLE[l.surface].color }} />
          <div className="text-sm font-semibold">{l.from.name} → {l.to.name}</div>
          <div className="text-xs text-gray-500">
            {l.km} km · {SURFACE_STYLE[l.surface].label} · ~{formatHours(l.hours)}
            {l.to.fuel ? " · ⛽ fuel at destination" : " · no reliable fuel"}
          </div>
          {(l.note || l.seasonal) && <div className="mt-0.5 text-xs text-brand-orange-dark">{l.seasonal && "Dry season only. "}{l.note}</div>}
        </li>
      ))}
    </ol>
  );
}
