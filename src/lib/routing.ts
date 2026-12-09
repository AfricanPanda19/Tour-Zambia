import { EDGES, NODES, SPEED_KMH, SURFACE_FUEL_FACTOR, nodeById, type RoadEdge, type RoadNode, type Surface } from "@/data/roads";
import { fuelPrice, RAINY_MONTHS, type FuelType } from "./config";

export interface RouteLeg {
  from: RoadNode;
  to: RoadNode;
  km: number;
  surface: Surface;
  hours: number;
  seasonal: boolean;
  note?: string;
}

export interface Route {
  legs: RouteLeg[];
  km: number;
  hours: number;
}

/** Dijkstra on drive time. If `avoidSeasonal`, wet-season-only tracks are skipped. */
export function findRoute(fromId: string, toId: string, avoidSeasonal = false): Route | null {
  if (fromId === toId) return { legs: [], km: 0, hours: 0 };
  const dist = new Map<string, number>(NODES.map((n) => [n.id, Infinity]));
  const prev = new Map<string, { node: string; edge: RoadEdge }>();
  const unvisited = new Set(NODES.map((n) => n.id));
  dist.set(fromId, 0);

  while (unvisited.size) {
    let current: string | null = null;
    for (const id of unvisited) if (current === null || dist.get(id)! < dist.get(current)!) current = id;
    if (current === null || dist.get(current) === Infinity) break;
    unvisited.delete(current);
    if (current === toId) break;
    for (const e of EDGES) {
      if (avoidSeasonal && e.seasonal) continue;
      const other = e.a === current ? e.b : e.b === current ? e.a : null;
      if (!other || !unvisited.has(other)) continue;
      const alt = dist.get(current)! + e.km / SPEED_KMH[e.surface];
      if (alt < dist.get(other)!) {
        dist.set(other, alt);
        prev.set(other, { node: current, edge: e });
      }
    }
  }
  if (!prev.has(toId)) return null;

  const legs: RouteLeg[] = [];
  let cursor = toId;
  while (cursor !== fromId) {
    const step = prev.get(cursor)!;
    legs.unshift({
      from: nodeById(step.node)!,
      to: nodeById(cursor)!,
      km: step.edge.km,
      surface: step.edge.surface,
      hours: step.edge.km / SPEED_KMH[step.edge.surface],
      seasonal: !!step.edge.seasonal,
      note: step.edge.note,
    });
    cursor = step.node;
  }
  return { legs, km: sum(legs.map((l) => l.km)), hours: sum(legs.map((l) => l.hours)) };
}

export interface FuelEstimate {
  litres: number;
  cost: number; // ZMW
  bySurface: Record<Surface, number>; // km
  longestDryStretchKm: number; // longest distance between reliable fuel stops
  rangeKm: number;
  rangeWarning: boolean;
}

export function estimateFuel(
  route: Route,
  opts: { litresPer100km: number; fuel: FuelType; tankLitres: number; priceOverride?: number },
): FuelEstimate {
  let litres = 0;
  let cost = 0;
  const bySurface: Record<Surface, number> = { tar: 0, gravel: 0, "4x4": 0 };
  let stretch = 0;
  let longest = 0;
  for (const leg of route.legs) {
    const l = (leg.km / 100) * opts.litresPer100km * SURFACE_FUEL_FACTOR[leg.surface];
    litres += l;
    // Fuel is bought where the leg starts, at that province's price.
    cost += l * (opts.priceOverride ?? fuelPrice(opts.fuel, leg.from.province));
    bySurface[leg.surface] += leg.km;
    stretch += leg.km;
    if (leg.to.fuel) {
      longest = Math.max(longest, stretch);
      stretch = 0;
    }
  }
  // A dead-end with no fuel (e.g. a park) means you must also drive back out.
  longest = Math.max(longest, stretch * 2);
  const rangeKm = (opts.tankLitres / (opts.litresPer100km * 1.15)) * 100;
  return { litres, cost, bySurface, longestDryStretchKm: longest, rangeKm, rangeWarning: longest > rangeKm * 0.8 };
}

export const isRainyMonth = (month: number) => RAINY_MONTHS.includes(month);

export function formatHours(h: number) {
  const hrs = Math.floor(h);
  const mins = Math.round((h - hrs) * 60 / 5) * 5;
  if (mins === 60) return `${hrs + 1}h`;
  return hrs ? `${hrs}h${mins ? ` ${mins}m` : ""}` : `${mins}m`;
}

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
