import { NODES } from "@/data/roads";
import { DESTINATIONS } from "@/data/destinations";
import type { PickItem } from "~/components/PlacePicker";

export const NODE_ITEMS: PickItem[] = [...NODES].sort((a, b) => a.name.localeCompare(b.name))
  .map((n) => ({ id: n.id, name: n.name, detail: `${n.province} Province${n.fuel ? " · ⛽ fuel" : ""}` }));

export const DESTINATION_ITEMS: PickItem[] = [...DESTINATIONS].sort((a, b) => a.name.localeCompare(b.name))
  .map((d) => ({ id: d.id, name: d.name, detail: `${d.province} Province` }));
