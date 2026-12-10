"use client";
// Picks the map provider: Google Maps when a browser key is configured,
// otherwise (or if Google fails in any way) OpenStreetMap via Leaflet.
// Both only render in the browser.
import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import { GOOGLE_MAPS } from "@/lib/config";
import type { MapProps } from "./types";

const loading = () => <div className="flex h-full min-h-40 w-full items-center justify-center bg-brand-green-light/40 text-sm text-gray-500">Loading map…</div>;
const LeafletMap = dynamic(() => import("./LeafletMap"), { ssr: false, loading });
const GoogleMapView = dynamic(() => import("./GoogleMap"), { ssr: false, loading });

// Shared for the whole visit: once Google fails, every map uses OpenStreetMap.
let googleFailed = false;
const listeners = new Set<() => void>();
function markGoogleFailed(reason: string) {
  if (googleFailed) return;
  googleFailed = true;
  console.warn(`Google Maps unavailable (${reason}); using OpenStreetMap instead. Check the API key, its allowed websites and billing.`);
  listeners.forEach((fn) => fn());
}

// Google calls this global when the key is rejected (invalid key, wrong website, billing off).
if (typeof window !== "undefined" && GOOGLE_MAPS.apiKey) {
  const w = window as unknown as { gm_authFailure?: () => void };
  const previous = w.gm_authFailure;
  w.gm_authFailure = () => { previous?.(); markGoogleFailed("key rejected"); };
}

/** Catches any crash inside the Google map and switches to OpenStreetMap. */
class GoogleBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error) { markGoogleFailed(error.message); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function ZambiaMap(props: MapProps) {
  const [useGoogle, setUseGoogle] = useState(!!GOOGLE_MAPS.apiKey && !googleFailed);
  useEffect(() => {
    const off = () => setUseGoogle(false);
    if (googleFailed) off();
    listeners.add(off);
    return () => { listeners.delete(off); };
  }, []);

  return (
    <div className={`overflow-hidden ${props.className ?? "h-80"}`}>
      {useGoogle ? (
        <GoogleBoundary>
          <GoogleMapView {...props} className="h-full" onFail={() => markGoogleFailed("failed to load")} />
        </GoogleBoundary>
      ) : <LeafletMap {...props} className="h-full" />}
    </div>
  );
}
