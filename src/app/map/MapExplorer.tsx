"use client";
import { useEffect, useState } from "react";
import ZambiaMap from "@/components/map/ZambiaMap";
import type { MapProps } from "@/components/map/types";
import { SURFACE_STYLE } from "@/components/RouteBits";
import { DESTINATION_CATEGORIES, categoryById } from "@/data/categories";

export default function MapExplorer({ destinations, initialCategory }: { destinations: NonNullable<MapProps["destinations"]>; initialCategory?: string }) {
  const [category, setCategory] = useState(initialCategory && categoryById(initialCategory) ? initialCategory : "");
  const shown = category ? destinations.filter((d) => d.categories.some((c) => c === category)) : destinations;
  const choose = (c: string) => {
    setCategory(c);
    const url = new URL(window.location.href);
    if (c) url.searchParams.set("category", c); else url.searchParams.delete("category");
    window.history.replaceState(null, "", url);
  };
  const [roads, setRoads] = useState(true);
  const [fuel, setFuel] = useState(false);
  const [open, setOpen] = useState(true);
  useEffect(() => { if (window.innerWidth < 640) setOpen(false); }, []);
  return (
    <div className="relative">
      <ZambiaMap destinations={shown} cluster showRoads={roads} showFuel={fuel} className="h-[calc(100dvh-4.25rem-4rem)] lg:h-[calc(100dvh-4.25rem)]" />
      <div className="absolute left-3 top-3 z-[500] w-56 max-w-[calc(100%-1.5rem)] rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur">
        <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between text-left" aria-expanded={open}>
          <h1 className="text-sm font-extrabold">Map of Zambia</h1>
          <span className="text-xs text-gray-400">{open ? "▲" : "Layers ▼"}</span>
        </button>
        {open && <>
        <p className="text-xs text-gray-500">Tap a destination to explore it. Tap an orange number to zoom in.</p>
        <label htmlFor="map-category" className="mt-2 block text-xs font-semibold text-gray-600">Show</label>
        <select id="map-category" value={category} onChange={(e) => choose(e.target.value)} className="input mt-1 py-1.5 text-sm">
          <option value="">All destinations ({destinations.length})</option>
          {DESTINATION_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label} ({destinations.filter((d) => d.categories.some((x) => x === c.id)).length})</option>
          ))}
        </select>
        <label className="mt-2 flex items-center gap-2 text-sm"><input type="checkbox" checked={roads} onChange={(e) => setRoads(e.target.checked)} className="accent-brand-green" /> Main roads</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={fuel} onChange={(e) => setFuel(e.target.checked)} className="accent-brand-green" /> Fuel stops</label>
        {(roads || fuel) && (
          <div className="mt-2 space-y-1 border-t border-gray-100 pt-2 text-[11px] text-gray-600">
            {roads && Object.values(SURFACE_STYLE).map((s) => <div key={s.label} className="flex items-center gap-2"><span className="h-1 w-5 rounded" style={{ background: s.color }} />{s.label}</div>)}
            {roads && <div className="flex items-center gap-2"><span className="w-5 border-t-2 border-dashed border-gray-500" />Dry season only</div>}
            {fuel && <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-brand-green" />Fuel <span className="ml-2 h-2.5 w-2.5 rounded-full bg-gray-400" />No reliable fuel</div>}
            <div className="pt-1 text-[10px] text-gray-400">Roads are drawn as straight lines between towns.</div>
          </div>
        )}
        </>}
      </div>
    </div>
  );
}
