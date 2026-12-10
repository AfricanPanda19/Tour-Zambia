"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Link from "next/link";
import { useEffect } from "react";
import { CircleMarker, MapContainer, Marker, Polyline, Popup, TileLayer, Tooltip, useMap, ZoomControl } from "react-leaflet";
import { EDGES, NODES, nodeById } from "@/data/roads";
import { MAP } from "@/lib/config";
import type { RouteLeg } from "@/lib/routing";
import { SURFACE_STYLE } from "@/components/RouteBits";
import type { MapProps } from "./types";

const pin = (icon: string) => L.divIcon({ html: `<div class="tz-pin">${icon}</div>`, className: "", iconSize: [36, 36], iconAnchor: [18, 18], popupAnchor: [0, -16] });
const stopIcon = (label: string, start: boolean) => L.divIcon({ html: `<div class="tz-stop${start ? " start" : ""}">${label}</div>`, className: "", iconSize: [28, 28], iconAnchor: [14, 14] });

function Fit({ points }: { points: [number, number][] }) {
  const map = useMap();
  const key = JSON.stringify(points);
  useEffect(() => {
    // The container can still be resizing when the map mounts (dynamic import, flex layout).
    const fit = () => {
      map.invalidateSize();
      if (points.length >= 2) map.fitBounds(L.latLngBounds(points), { padding: [36, 36] });
      else if (points.length === 1) map.setView(points[0], 8);
      else map.fitBounds(MAP.zambiaBounds);
    };
    fit();
    const t = setTimeout(fit, 250);
    const ro = new ResizeObserver(() => map.invalidateSize());
    ro.observe(map.getContainer());
    return () => { clearTimeout(t); ro.disconnect(); };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

const legPath = (l: RouteLeg): [number, number][] => [[l.from.lat, l.from.lng], [l.to.lat, l.to.lng]];

export default function MapInner({ destinations = [], showRoads = false, showFuel = false, routes = [], stops = [], className = "h-80" }: MapProps) {
  const routePoints = routes.flat().flatMap(legPath);
  const fitPoints: [number, number][] = routePoints.length ? routePoints : stops.length ? stops.map((s) => [s.lat, s.lng]) : [];

  return (
    <MapContainer bounds={MAP.zambiaBounds} scrollWheelZoom={false} zoomControl={false} zoomSnap={0.25} className={`z-0 w-full ${className}`}>
      <TileLayer url={MAP.tileUrl} attribution={MAP.attribution} />
      <ZoomControl position="bottomright" />
      <Fit points={fitPoints} />

      {showRoads && EDGES.map((e, i) => {
        const a = nodeById(e.a)!, b = nodeById(e.b)!;
        return (
          <Polyline key={i} positions={[[a.lat, a.lng], [b.lat, b.lng]]}
            pathOptions={{ color: SURFACE_STYLE[e.surface].color, weight: 3, opacity: 0.55, dashArray: e.seasonal ? "6 6" : undefined }}>
            <Tooltip sticky>{a.name} – {b.name}: {e.km} km, {SURFACE_STYLE[e.surface].label.toLowerCase()}{e.seasonal ? " (dry season only)" : ""}</Tooltip>
          </Polyline>
        );
      })}

      {routes.flat().map((l, i) => (
        <Polyline key={`r${i}`} positions={legPath(l)} pathOptions={{ color: SURFACE_STYLE[l.surface].color, weight: 6, opacity: 0.9, dashArray: l.seasonal ? "8 8" : undefined }}>
          <Tooltip sticky>{l.from.name} → {l.to.name}: {l.km} km</Tooltip>
        </Polyline>
      ))}

      {showFuel && NODES.map((n) => (
        <CircleMarker key={n.id} center={[n.lat, n.lng]} radius={5}
          pathOptions={{ color: "#fff", weight: 2, fillColor: n.fuel ? "#1a7f3c" : "#9ca3af", fillOpacity: 1 }}>
          <Tooltip>{n.name}: {n.fuel ? "⛽ fuel available" : "no reliable fuel"}</Tooltip>
        </CircleMarker>
      ))}

      {destinations.map((d) => (
        <Marker key={d.id} position={[d.coordinates.lat, d.coordinates.lng]} icon={pin(d.icon)}>
          <Popup>
            <div className="min-w-[180px]">
              <div className="text-[10px] font-bold uppercase tracking-wide text-brand-orange">{d.province} Province</div>
              <div className="text-sm font-bold">{d.name}</div>
              <div className="mt-0.5 text-xs text-gray-600">{d.tagline}</div>
              {d.counts && <div className="mt-1 text-xs text-gray-500">{d.counts.stays} stays · {d.counts.tours} tours</div>}
              <div className="mt-2 flex gap-2 text-xs font-semibold">
                <Link href={`/destinations/${d.slug}`} className="text-brand-green">Explore →</Link>
                <Link href={`/plan?stops=${d.id}:2`} className="text-brand-orange">Plan trip</Link>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}

      {stops.map((s, i) => (
        <Marker key={`s${i}`} position={[s.lat, s.lng]} icon={stopIcon(s.label, !!s.start)}>
          <Tooltip direction="top" offset={[0, -12]}>{s.title}</Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
