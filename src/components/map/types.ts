import type { Destination } from "@/lib/types";
import type { RouteLeg } from "@/lib/routing";

export interface MapStop { lat: number; lng: number; label: string; title: string; start?: boolean }
export interface MapProps {
  destinations?: (Destination & { counts?: { stays: number; tours: number } })[];
  showRoads?: boolean;
  showFuel?: boolean;
  routes?: RouteLeg[][];
  stops?: MapStop[];
  className?: string;
  /** Merge nearby destination markers into numbered clusters that split apart on zoom. */
  cluster?: boolean;
}
