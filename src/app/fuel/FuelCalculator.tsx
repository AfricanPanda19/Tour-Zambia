"use client";
import { useMemo, useState } from "react";
import { NODES } from "@/data/roads";
import { fuelPrice, VEHICLES, type FuelType } from "@/lib/config";
import { estimateFuel, findRoute, formatHours, isRainyMonth } from "@/lib/routing";
import { formatZMW } from "@/lib/currency";
import { LegList, SurfaceBar } from "@/components/RouteBits";
import ZambiaMap from "@/components/map/ZambiaMap";
import { NavigateButton } from "@/components/NavigateButton";

const sortedNodes = [...NODES].sort((a, b) => a.name.localeCompare(b.name));

export default function FuelCalculator({ initialFrom, initialTo }: { initialFrom: string; initialTo: string }) {
  const [from, setFrom] = useState(NODES.some((n) => n.id === initialFrom) ? initialFrom : "lusaka");
  const [to, setTo] = useState(NODES.some((n) => n.id === initialTo) ? initialTo : "livingstone");
  const [vehicleId, setVehicleId] = useState("sedan");
  const preset = VEHICLES.find((v) => v.id === vehicleId);
  const [custom, setCustom] = useState({ l100: 8, fuel: "petrol" as FuelType, tank: 55 });
  const [priceOverride, setPriceOverride] = useState("");
  const [roundTrip, setRoundTrip] = useState(false);
  const [people, setPeople] = useState(1);
  const [avoidSeasonal, setAvoidSeasonal] = useState(isRainyMonth(new Date().getMonth() + 1));

  const vehicle = preset ?? { litresPer100km: custom.l100, fuel: custom.fuel, tankLitres: custom.tank };
  const fromNode = NODES.find((n) => n.id === from)!;

  const result = useMemo(() => {
    const route = findRoute(from, to, avoidSeasonal) ?? (avoidSeasonal ? findRoute(from, to, false) : null);
    if (!route) return null;
    const est = estimateFuel(route, { ...vehicle, priceOverride: priceOverride ? +priceOverride : undefined });
    const k = roundTrip ? 2 : 1;
    return { route, est, km: route.km * k, hours: route.hours * k, litres: est.litres * k, cost: est.cost * k };
  }, [from, to, avoidSeasonal, vehicle.litresPer100km, vehicle.fuel, vehicle.tankLitres, priceOverride, roundTrip]); // eslint-disable-line react-hooks/exhaustive-deps

  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div className="container-app mt-6 grid gap-6 lg:grid-cols-5">
      <div className="card space-y-4 p-5 lg:col-span-2">
        <div className="grid grid-cols-[1fr_auto] items-end gap-2">
          <div><label className="label">From</label><NodeSelect value={from} onChange={setFrom} /></div>
          <span />
          <div><label className="label">To</label><NodeSelect value={to} onChange={setTo} /></div>
          <button onClick={swap} className="btn-ghost h-[42px] px-3" aria-label="Swap">⇅</button>
        </div>
        <div>
          <label className="label">Vehicle</label>
          <select className="input" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)}>
            {VEHICLES.map((v) => <option key={v.id} value={v.id}>{v.label} — {v.litresPer100km} L/100km {v.fuel}</option>)}
            <option value="custom">My own vehicle…</option>
          </select>
        </div>
        {!preset && (
          <div className="grid grid-cols-3 gap-2">
            <div><label className="label">L/100km</label><input type="number" step="0.1" className="input" value={custom.l100} onChange={(e) => setCustom({ ...custom, l100: +e.target.value })} /></div>
            <div><label className="label">Fuel</label>
              <select className="input" value={custom.fuel} onChange={(e) => setCustom({ ...custom, fuel: e.target.value as FuelType })}><option value="petrol">Petrol</option><option value="diesel">Diesel</option></select></div>
            <div><label className="label">Tank (L)</label><input type="number" className="input" value={custom.tank} onChange={(e) => setCustom({ ...custom, tank: +e.target.value })} /></div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="label">Price per litre (K)</label>
            <input type="number" step="0.01" className="input" placeholder={`${fuelPrice(vehicle.fuel, fromNode.province)} (${fromNode.province})`} value={priceOverride} onChange={(e) => setPriceOverride(e.target.value)} />
          </div>
          <div><label className="label">Split between</label><input type="number" min={1} className="input" value={people} onChange={(e) => setPeople(Math.max(1, +e.target.value))} /></div>
        </div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={roundTrip} onChange={(e) => setRoundTrip(e.target.checked)} className="accent-brand-green" /> Return trip</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={avoidSeasonal} onChange={(e) => setAvoidSeasonal(e.target.checked)} className="accent-brand-green" /> Avoid dry-season-only 4x4 tracks</label>
        <p className="text-xs text-gray-500">If you leave the price blank, we use each province's pump price (placeholder ERB figures).</p>
      </div>

      <div className="space-y-4 lg:col-span-3">
        {!result ? (
          <div className="card p-6 text-gray-600">{from === to ? "Choose two different places." : "No road route found between these places."}</div>
        ) : (
          <>
            <div className="card overflow-hidden">
              <div className="bg-gradient-to-r from-brand-green to-brand-green-dark p-5 text-white">
                <div className="text-sm text-white/80">Estimated fuel cost{roundTrip ? " (return)" : ""}</div>
                <div className="text-4xl font-extrabold">{formatZMW(result.cost)}</div>
                {people > 1 && <div className="mt-1 text-sm text-brand-orange-light">{formatZMW(result.cost / people)} each for {people} people</div>}
              </div>
              <div className="grid grid-cols-3 divide-x divide-gray-100 text-center">
                <Stat label="Distance" value={`${Math.round(result.km)} km`} />
                <Stat label="Driving" value={formatHours(result.hours)} />
                <Stat label="Fuel" value={`${Math.round(result.litres)} L`} />
              </div>
            </div>
            {result.est.rangeWarning && (
              <div className="rounded-2xl border border-brand-orange/30 bg-brand-orange-light p-4 text-sm text-brand-orange-dark">
                ⚠️ The longest stretch without reliable fuel is about <strong>{Math.round(result.est.longestDryStretchKm)} km</strong>. On rough roads your tank lasts roughly {Math.round(result.est.rangeKm)} km. Carry jerry cans or refuel at every opportunity.
              </div>
            )}
            <div className="card overflow-hidden">
              <ZambiaMap routes={[result.route.legs]} showFuel className="h-64 sm:h-80"
                stops={[
                  { lat: result.route.legs[0].from.lat, lng: result.route.legs[0].from.lng, label: "A", title: result.route.legs[0].from.name, start: true },
                  { lat: result.route.legs.at(-1)!.to.lat, lng: result.route.legs.at(-1)!.to.lng, label: "B", title: result.route.legs.at(-1)!.to.name },
                ]} />
            </div>
            <div className="card space-y-4 p-5">
              <NavigateButton className="btn-primary w-full sm:w-auto"
                origin={{ lat: result.route.legs[0].from.lat, lng: result.route.legs[0].from.lng }}
                destination={{ lat: result.route.legs.at(-1)!.to.lat, lng: result.route.legs.at(-1)!.to.lng }} />
              <SurfaceBar bySurface={result.est.bySurface} />
              <LegList legs={result.route.legs} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function NodeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return <select className="input" value={value} onChange={(e) => onChange(e.target.value)}>{sortedNodes.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</select>;
}
function Stat({ label, value }: { label: string; value: string }) {
  return <div className="p-3"><div className="text-xs uppercase tracking-wide text-gray-500">{label}</div><div className="text-lg font-bold">{value}</div></div>;
}
