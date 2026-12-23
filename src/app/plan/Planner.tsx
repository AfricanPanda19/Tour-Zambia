"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { NODES } from "@/data/roads";
import { VEHICLES } from "@/lib/config";
import { formatHours } from "@/lib/routing";
import { addDays, buildPlan, MAX_DRIVE_HOURS, type Stop } from "@/lib/itinerary";
import { describePrice, formatZMW } from "@/lib/currency";
import type { Accommodation, Destination, Tier, Tour } from "@/lib/types";
import { LegList } from "@/components/RouteBits";
import ZambiaMap from "@/components/map/ZambiaMap";
import { NavigateButton } from "@/components/NavigateButton";
import { MAX_WAYPOINTS } from "@/lib/directions";
import { nodeById } from "@/data/roads";

interface Props { destinations: Destination[]; stays: Accommodation[]; tours: Tour[]; operators: { id: string; name: string }[] }

const fmtDate = (d: Date) => d.toLocaleDateString("en-ZM", { weekday: "short", day: "numeric", month: "short" });
const iso = (d: Date) => d.toISOString().slice(0, 10);

export default function Planner({ destinations, stays, tours, operators }: Props) {
  const sp = useSearchParams();
  const router = useRouter();
  const [start, setStart] = useState(sp.get("start") ?? "lusaka");
  const [date, setDate] = useState(sp.get("date") ?? iso(addDays(new Date(), 14)));
  const [vehicleId, setVehicleId] = useState(sp.get("v") ?? "pickup");
  const [people, setPeople] = useState(+(sp.get("p") ?? 2));
  const [style, setStyle] = useState<Tier>((sp.get("style") as Tier) ?? "mid");
  const [returnHome, setReturnHome] = useState(sp.get("ret") !== "0");
  const [stops, setStops] = useState<Stop[]>(() => parseStops(sp.get("stops")) ?? [{ destId: "livingstone", nights: 3 }]);
  const [savedMsg, setSavedMsg] = useState("");

  // Restore the last saved plan if the URL doesn't name one.
  useEffect(() => {
    if (sp.get("stops")) return;
    try {
      const saved = JSON.parse(localStorage.getItem("tz-plan") ?? "null");
      if (saved?.stops?.length) { setStart(saved.start); setVehicleId(saved.vehicleId); setPeople(saved.people); setStyle(saved.style); setReturnHome(saved.returnHome); setStops(saved.stops); }
    } catch { /* ignore */ }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const vehicle = VEHICLES.find((v) => v.id === vehicleId) ?? VEHICLES[0];
  const startDate = new Date(date + "T08:00:00");

  const plan = useMemo(
    () => buildPlan({ start, stops, returnHome, vehicle, startDate, people, style, destinations, stays, tours }),
    [start, stops, returnHome, vehicleId, date, style, people], // eslint-disable-line react-hooks/exhaustive-deps
  );

  const update = (i: number, patch: Partial<Stop>) => setStops(stops.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const move = (i: number, dir: -1 | 1) => { const n = [...stops]; [n[i], n[i + dir]] = [n[i + dir], n[i]]; setStops(n); };
  const shareUrl = () => `/plan?start=${start}&date=${date}&v=${vehicleId}&p=${people}&style=${style}&ret=${returnHome ? 1 : 0}&stops=${stops.map((s) => `${s.destId}:${s.nights}`).join(",")}`;
  const save = () => {
    localStorage.setItem("tz-plan", JSON.stringify({ start, vehicleId, people, style, returnHome, stops, date }));
    router.replace(shareUrl(), { scroll: false });
    navigator.clipboard?.writeText(location.origin + shareUrl()).catch(() => {});
    setSavedMsg("Saved on this device. Link copied to share.");
    setTimeout(() => setSavedMsg(""), 3000);
  };

  return (
    <div className="container-app mt-6 grid gap-6 lg:grid-cols-5">
      {/* Builder */}
      <div className="no-print space-y-4 lg:col-span-2">
        <div className="card grid grid-cols-2 gap-3 p-5">
          <div className="col-span-2"><label className="label">Starting from</label>
            <select className="input" value={start} onChange={(e) => setStart(e.target.value)}>{[...NODES].sort((a, b) => a.name.localeCompare(b.name)).map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</select></div>
          <div><label className="label">Start date</label><input type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} /></div>
          <div><label className="label">Travellers</label><input type="number" min={1} className="input" value={people} onChange={(e) => setPeople(Math.max(1, +e.target.value))} /></div>
          <div className="col-span-2"><label className="label">Vehicle</label>
            <select className="input" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>{VEHICLES.map((v) => <option key={v.id} value={v.id}>{v.label}</option>)}</select></div>
          <div className="col-span-2"><label className="label">Stay style</label>
            <div className="grid grid-cols-3 gap-1 rounded-full bg-gray-100 p-1">
              {(["budget", "mid", "luxury"] as Tier[]).map((t) => (
                <button key={t} onClick={() => setStyle(t)} className={`rounded-full py-1.5 text-sm font-medium capitalize ${style === t ? "bg-white text-brand-green shadow-sm" : "text-gray-500"}`}>{t === "mid" ? "Mid-range" : t}</button>
              ))}
            </div></div>
        </div>

        <div className="card p-5">
          <h2 className="font-bold">Stops</h2>
          <ol className="mt-3 space-y-2">
            {stops.map((s, i) => (
              <li key={i} className="flex items-center gap-2 rounded-xl border border-gray-100 p-2">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-orange text-xs font-bold text-white">{i + 1}</span>
                <select className="input min-w-0 flex-1 py-1.5" value={s.destId} onChange={(e) => update(i, { destId: e.target.value })}>
                  {destinations.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
                <input type="number" min={1} max={30} className="input w-16 py-1.5" value={s.nights} onChange={(e) => update(i, { nights: Math.max(1, +e.target.value) })} aria-label="Nights" />
                <span className="text-xs text-gray-500">nts</span>
                <div className="flex flex-col">
                  <button disabled={i === 0} onClick={() => move(i, -1)} className="px-1 text-xs text-gray-400 disabled:opacity-30" aria-label="Move up">▲</button>
                  <button disabled={i === stops.length - 1} onClick={() => move(i, 1)} className="px-1 text-xs text-gray-400 disabled:opacity-30" aria-label="Move down">▼</button>
                </div>
                <button onClick={() => setStops(stops.filter((_, j) => j !== i))} className="px-1 text-gray-400 hover:text-red-500" aria-label="Remove">✕</button>
              </li>
            ))}
          </ol>
          <button onClick={() => setStops([...stops, { destId: destinations.find((d) => !stops.some((s) => s.destId === d.id))?.id ?? destinations[0].id, nights: 2 }])} className="btn-ghost mt-3 w-full">+ Add a stop</button>
          <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={returnHome} onChange={(e) => setReturnHome(e.target.checked)} className="accent-brand-green" /> Return to start</label>
        </div>
        <div className="flex gap-2">
          <button onClick={save} className="btn-primary flex-1">Save & share</button>
          <button onClick={() => window.print()} className="btn-ghost">Print</button>
        </div>
        {savedMsg && <p className="text-center text-sm text-brand-green">{savedMsg}</p>}
      </div>

      {/* Itinerary */}
      <div className="space-y-4 lg:col-span-3">
        <div className="card grid grid-cols-2 divide-gray-100 overflow-hidden sm:grid-cols-4 sm:divide-x">
          <Stat label="Days" value={`${plan.totalDays}`} />
          <Stat label="Distance" value={`${Math.round(plan.km).toLocaleString()} km`} />
          <Stat label="Fuel" value={formatZMW(plan.fuelCost)} accent />
          <Stat label="Stays (est.)" value={formatZMW(plan.stayCost)} accent />
        </div>
        <p className="text-xs text-gray-500">Estimated total for fuel and accommodation: <strong className="text-ink">{formatZMW(plan.fuelCost + plan.stayCost)}</strong> for {people} {people === 1 ? "traveller" : "travellers"}. Park fees, food and activities are extra. USD prices are converted at an approximate rate.</p>

        {stops.length > 0 && (
          <div className="card no-print overflow-hidden">
            <ZambiaMap className="h-64 sm:h-80"
              routes={plan.hops.map((h) => h.route?.legs ?? [])}
              stops={[
                ...(() => { const n = nodeById(start)!; return [{ lat: n.lat, lng: n.lng, label: "★", title: `Start: ${n.name}`, start: true }]; })(),
                ...plan.segments.map((seg, i) => ({ lat: seg.d.coordinates.lat, lng: seg.d.coordinates.lng, label: String(i + 1), title: `${i + 1}. ${seg.d.name} (${seg.stop.nights} nights)` })),
              ]} />
            {(() => {
              const s = nodeById(start)!;
              const pts = plan.segments.map((seg) => seg.d.coordinates);
              const dest = returnHome ? { lat: s.lat, lng: s.lng } : pts[pts.length - 1];
              const waypoints = returnHome ? pts : pts.slice(0, -1);
              return (
                <div className="flex flex-wrap items-center gap-2 border-t border-gray-100 p-3">
                  <NavigateButton origin={{ lat: s.lat, lng: s.lng }} destination={dest} waypoints={waypoints} label="Open whole trip in Google Maps" className="btn-ghost" />
                  {waypoints.length > MAX_WAYPOINTS && <span className="text-xs text-gray-500">Google Maps shows the first {MAX_WAYPOINTS} stops.</span>}
                </div>
              );
            })()}
          </div>
        )}

        {plan.tripRainy && (
          <div className="rounded-2xl border border-brand-orange/30 bg-brand-orange-light p-4 text-sm text-brand-orange-dark">🌧️ Your trip starts in the rainy season (Nov–Apr). We've avoided dry-season-only tracks. Some parks and camps may be closed, so check before you travel.</div>
        )}

        {stops.length === 0 && <div className="card p-6 text-gray-600">Add your first stop to start planning.</div>}

        {plan.segments.map((seg, i) => (
          <div key={i} className="card overflow-hidden">
            {seg.hop.route && seg.hop.route.km > 0 && (
              <details className="border-b border-gray-100 bg-gray-50/70 px-5 py-3">
                <summary className="cursor-pointer text-sm">
                  🚗 <strong>{fmtDate(addDays(seg.arrive, -(seg.driveDays - 1)))}</strong>: drive {Math.round(seg.hop.route.km)} km, about {formatHours(seg.hop.route.hours)}
                  {seg.driveDays > 1 && <span className="text-brand-orange-dark"> (split over {seg.driveDays} days)</span>}
                </summary>
                <div className="mt-3"><LegList legs={seg.hop.route.legs} /></div>
              </details>
            )}
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-brand-orange">{fmtDate(seg.arrive)} – {fmtDate(seg.leave)} · {seg.stop.nights} {seg.stop.nights === 1 ? "night" : "nights"}</div>
                  <Link href={`/destinations/${seg.d.slug}`} className="text-lg font-bold hover:text-brand-green">{seg.d.icon} {seg.d.name}</Link>
                </div>
              </div>
              {seg.rainy && seg.d.rainySeason !== "open" && (
                <p className="mt-2 rounded-lg bg-brand-orange-light px-3 py-2 text-xs text-brand-orange-dark">Rainy season: access is <strong>{seg.d.rainySeason}</strong>. {seg.d.rainyNote}</p>
              )}
              {seg.pick ? (
                <div className="mt-3 rounded-xl border border-brand-green/20 bg-brand-green-light/50 p-3">
                  <div className="text-xs font-semibold uppercase text-brand-green-dark">Suggested stay</div>
                  <div className="flex items-baseline justify-between gap-2">
                    <Link href={`/stay/${seg.pick.slug}`} className="font-semibold hover:underline">{seg.pick.name}</Link>
                    <PriceInline price={seg.pick.priceFrom!} />
                  </div>
                  {seg.alternatives.length > 0 && (
                    <div className="mt-1 text-xs text-gray-600">Or: {seg.alternatives.map((a, k) => <span key={a.id}>{k > 0 && ", "}<Link href={`/stay/${a.slug}`} className="hover:underline">{a.name}</Link></span>)}</div>
                  )}
                </div>
              ) : <p className="mt-3 text-sm text-gray-500">No stays listed here yet. <Link href="/logistics" className="text-brand-green">Contact the concierge</Link>.</p>}
              {seg.things.length > 0 && (
                <div className="mt-3">
                  <div className="text-xs font-semibold uppercase text-gray-500">Things to do</div>
                  <ul className="mt-1 space-y-1 text-sm">
                    {seg.things.slice(0, 3).map((t) => (
                      <li key={t.id} className="flex justify-between gap-2"><Link href={`/tours/${t.slug}`} className="hover:text-brand-green">{t.name} <span className="text-xs text-gray-400">· {operators.find((o) => o.id === t.operatorId)?.name}</span></Link><PriceInline price={t.price} /></li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}

        {plan.finalHop?.route && plan.finalHop.route.km > 0 && (
          <div className="card p-5 text-sm">🏁 <strong>{fmtDate(addDays(startDate, plan.totalDays - 1))}</strong>: drive home, {Math.round(plan.finalHop.route.km)} km, about {formatHours(plan.finalHop.route.hours)}.</div>
        )}
        {plan.longestDay > MAX_DRIVE_HOURS && <p className="text-xs text-gray-500">Days with more than {MAX_DRIVE_HOURS} hours of driving are split, with an overnight stop on the way. Avoid driving after dark on Zambian highways.</p>}
      </div>
    </div>
  );
}

function parseStops(s: string | null): Stop[] | null {
  if (!s) return null;
  const out = s.split(",").map((p) => { const [destId, n] = p.split(":"); return { destId, nights: Math.max(1, +n || 2) }; }).filter((x) => x.destId);
  return out.length ? out : null;
}
function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return <div className="p-3 text-center"><div className="text-xs uppercase tracking-wide text-gray-500">{label}</div><div className={`text-lg font-bold ${accent ? "text-brand-green" : ""}`}>{value}</div></div>;
}
function PriceInline({ price }: { price: import("@/lib/types").Price }) {
  const p = describePrice(price);
  return <span className="shrink-0 text-right text-xs"><span className="font-semibold">{p.primary}</span>{p.approx && <span className="block text-[10px] text-brand-orange-dark">{p.secondary}</span>}</span>;
}
