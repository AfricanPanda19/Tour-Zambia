"use client";
// Leaflet touches `window`, so the map only renders in the browser.
import dynamic from "next/dynamic";
import type { MapProps } from "./types";

const MapInner = dynamic(() => import("./MapInner"), {
  ssr: false,
  loading: () => <div className="flex h-full min-h-40 w-full items-center justify-center bg-brand-green-light/40 text-sm text-gray-500">Loading map…</div>,
});

export default function ZambiaMap(props: MapProps) {
  return (
    <div className={`overflow-hidden ${props.className ?? "h-80"}`}>
      <MapInner {...props} className="h-full" />
    </div>
  );
}
