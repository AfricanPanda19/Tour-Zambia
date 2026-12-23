// The trip planner's calculation, shared by the website and the Android app.
import { estimateFuel, findRoute, isRainyMonth, type Route } from "@/lib/routing";
import { toZmw } from "@/lib/currency";
import type { VehiclePreset } from "@/lib/config";
import type { Accommodation, Destination, Tier, Tour } from "@/lib/types";

export interface Stop { destId: string; nights: number }
export const MAX_DRIVE_HOURS = 9;
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };

export interface PlanInput {
  start: string; // road node id
  stops: Stop[];
  returnHome: boolean;
  vehicle: VehiclePreset;
  startDate: Date;
  people: number;
  style: Tier;
  destinations: Destination[];
  stays: Accommodation[];
  tours: Tour[];
}

export function buildPlan({ start, stops, returnHome, vehicle, startDate, people, style, destinations, stays, tours }: PlanInput) {
  const dest = (id: string) => destinations.find((d) => d.id === id)!;
  const tripRainy = isRainyMonth(startDate.getMonth() + 1);
  const points = [start, ...stops.map((s) => dest(s.destId).nodeId)];
  if (returnHome) points.push(start);
  const hops: { route: Route | null; from: string; to: string }[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const route = findRoute(points[i], points[i + 1], tripRainy) ?? findRoute(points[i], points[i + 1], false);
    hops.push({ route, from: points[i], to: points[i + 1] });
  }
  let fuelCost = 0, km = 0, hours = 0, longestDay = 0;
  for (const h of hops) if (h.route) {
    const est = estimateFuel(h.route, vehicle);
    fuelCost += est.cost; km += h.route.km; hours += h.route.hours; longestDay = Math.max(longestDay, h.route.hours);
  }

  // Build the day-by-day schedule.
  let day = 0;
  let stayCost = 0;
  const segments = stops.map((s, i) => {
    const d = dest(s.destId);
    const hop = hops[i];
    const driveDays = hop.route ? Math.max(1, Math.ceil(hop.route.hours / MAX_DRIVE_HOURS)) : 1;
    const arrive = addDays(startDate, day + driveDays - 1);
    day += driveDays - 1 + s.nights;
    const leave = addDays(startDate, day);
    const months = new Set<number>(); for (let k = 0; k <= s.nights; k++) months.add(addDays(arrive, k).getMonth() + 1);
    const rainy = [...months].some(isRainyMonth);
    // Waterfalls and other remote sites may have no listings: fall back to nearby destinations.
    const own = stays.filter((x) => x.destinationId === d.id && x.priceFrom);
    const pool = own.length ? own : stays.filter((x) => (d.nearby ?? []).includes(x.destinationId) && x.priceFrom);
    const options = pool.sort((a, b) => toZmw(a.priceFrom!) - toZmw(b.priceFrom!));
    const pick = options.find((x) => x.tier === style) ?? (style === "luxury" ? options[options.length - 1] : options[0]);
    if (pick?.priceFrom) {
      const perNight = toZmw(pick.priceFrom) * (pick.priceFrom.unit.startsWith("per person") ? people : 1);
      stayCost += perNight * s.nights;
    }
    const things = tours.filter((t) => (t.destinationId === d.id || (d.nearby ?? []).includes(t.destinationId)) && (!t.seasonalMonths || [...months].some((m) => t.seasonalMonths!.includes(m))));
    return { stop: s, d, hop, driveDays, arrive, leave, rainy, pick, alternatives: options.filter((o) => o.id !== pick?.id).slice(0, 2), things };
  });
  const finalHop = returnHome ? hops[hops.length - 1] : null;
  const totalDays = day + 1 + (finalHop?.route ? Math.ceil(finalHop.route.hours / MAX_DRIVE_HOURS) - 1 : 0);
  return { hops, segments, finalHop, fuelCost, km, hours, longestDay, stayCost, totalDays, tripRainy };
}
