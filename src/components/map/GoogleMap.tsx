"use client";
// Google Maps version of the map. Same props as LeafletMap.
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { MarkerClusterer, type Renderer } from "@googlemaps/markerclusterer";
import {
  AdvancedMarker, APILoadingStatus, APIProvider, InfoWindow, Map, Polyline,
  useAdvancedMarkerRef, useApiLoadingStatus, useMap,
} from "@vis.gl/react-google-maps";
import { EDGES, NODES, nodeById } from "@/data/roads";
import { GOOGLE_MAPS, MAP } from "@/lib/config";
import type { RouteLeg } from "@/lib/routing";
import { SURFACE_STYLE } from "@/components/RouteBits";
import type { MapProps } from "./types";

type LatLng = { lat: number; lng: number };
type Dest = NonNullable<MapProps["destinations"]>[number];

const ZAMBIA = { south: MAP.zambiaBounds[0][0], west: MAP.zambiaBounds[0][1], north: MAP.zambiaBounds[1][0], east: MAP.zambiaBounds[1][1] };

/** Reports a failed load (bad key, billing off, API blocked) so the parent can fall back to OpenStreetMap. */
function FailureWatch({ onFail }: { onFail: () => void }) {
  const status = useApiLoadingStatus();
  useEffect(() => {
    if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) onFail();
  }, [status, onFail]);
  return null;
}

function Fit({ points }: { points: LatLng[] }) {
  const map = useMap();
  const key = JSON.stringify(points);
  useEffect(() => {
    if (!map) return;
    if (points.length >= 2) {
      const b = new google.maps.LatLngBounds();
      points.forEach((p) => b.extend(p));
      map.fitBounds(b, 36);
    } else if (points.length === 1) {
      map.setCenter(points[0]);
      map.setZoom(8);
    } else map.fitBounds(ZAMBIA, 0);
  }, [map, key]); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

/** Google draws dashes with repeated symbols on an invisible line. */
function Line({ path, color, weight, opacity, dashed, onClick }: {
  path: LatLng[]; color: string; weight: number; opacity: number; dashed?: boolean; onClick?: (e: google.maps.MapMouseEvent) => void;
}) {
  if (!dashed) return <Polyline path={path} strokeColor={color} strokeWeight={weight} strokeOpacity={opacity} onClick={onClick} />;
  return (
    <Polyline path={path} strokeOpacity={0} onClick={onClick}
      icons={[{ icon: { path: "M 0,-1 0,1", strokeOpacity: opacity, strokeColor: color, scale: weight / 1.5 }, offset: "0", repeat: `${weight * 4}px` }]} />
  );
}

function DestinationMarker({ d, open, onOpen, onClose, onMarker }: {
  d: Dest; open: boolean; onOpen: () => void; onClose: () => void; onMarker?: (m: google.maps.marker.AdvancedMarkerElement | null, id: string) => void;
}) {
  const [ref, marker] = useAdvancedMarkerRef();
  useEffect(() => {
    onMarker?.(marker, d.id);
    return () => onMarker?.(null, d.id);
  }, [marker, d.id, onMarker]);
  return (
    <>
      <AdvancedMarker ref={ref} position={d.coordinates} title={d.name} onClick={onOpen}>
        <div className="tz-pin">{d.icon}</div>
      </AdvancedMarker>
      {open && (
        <InfoWindow anchor={marker} onCloseClick={onClose} headerDisabled>
          <div className="min-w-[180px] pr-1 font-sans">
            <div className="text-[10px] font-bold uppercase tracking-wide text-brand-orange">{d.province} Province</div>
            <div className="text-sm font-bold text-ink">{d.name}</div>
            <div className="mt-0.5 text-xs text-gray-600">{d.tagline}</div>
            {d.counts && <div className="mt-1 text-xs text-gray-500">{d.counts.stays} stays · {d.counts.tours} tours</div>}
            <div className="mt-2 flex gap-3 text-xs font-semibold">
              <Link href={`/destinations/${d.slug}`} className="text-brand-green">Explore →</Link>
              <Link href={`/plan?stops=${d.id}:2`} className="text-brand-orange">Plan trip</Link>
              <button onClick={onClose} className="ml-auto text-gray-400" aria-label="Close">✕</button>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

const clusterRenderer: Renderer = {
  render: ({ count, position }) => {
    const el = document.createElement("div");
    el.className = "tz-cluster";
    el.textContent = String(count);
    return new google.maps.marker.AdvancedMarkerElement({ position, content: el, zIndex: 500 + count, title: `${count} destinations: zoom in` });
  },
};

/** Destination markers, optionally grouped into clusters that split apart on zoom. */
function DestinationMarkers({ destinations, cluster, openId, setOpenId }: {
  destinations: Dest[]; cluster: boolean; openId: string | null; setOpenId: (id: string | null) => void;
}) {
  const map = useMap();
  const [markers, setMarkers] = useState<Record<string, google.maps.marker.AdvancedMarkerElement>>({});
  const clusterer = useMemo(() => (map && cluster ? new MarkerClusterer({ map, renderer: clusterRenderer }) : null), [map, cluster]);
  useEffect(() => () => clusterer?.setMap(null), [clusterer]);
  useEffect(() => {
    if (!clusterer) return;
    clusterer.clearMarkers();
    clusterer.addMarkers(Object.values(markers));
  }, [clusterer, markers]);
  const onMarker = useCallback((m: google.maps.marker.AdvancedMarkerElement | null, id: string) => {
    setMarkers((prev) => {
      if (m ? prev[id] === m : !(id in prev)) return prev;
      const next = { ...prev };
      if (m) next[id] = m; else delete next[id];
      return next;
    });
  }, []);
  return (
    <>
      {destinations.map((d) => (
        <DestinationMarker key={d.id} d={d} open={openId === d.id} onOpen={() => setOpenId(d.id)} onClose={() => setOpenId(null)} onMarker={cluster ? onMarker : undefined} />
      ))}
    </>
  );
}

const legPath = (l: RouteLeg): LatLng[] => [{ lat: l.from.lat, lng: l.from.lng }, { lat: l.to.lat, lng: l.to.lng }];

export default function GoogleMapView({ destinations = [], showRoads = false, showFuel = false, routes = [], stops = [], className = "h-80", cluster = false, onFail }: MapProps & { onFail: () => void }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [hint, setHint] = useState<{ pos: LatLng; text: string } | null>(null);
  const routePoints = routes.flat().flatMap(legPath);
  // Fit to the route, else the stops, else every destination shown, so no marker sits off the edge.
  const fitPoints = routePoints.length ? routePoints : stops.length ? stops.map((s) => ({ lat: s.lat, lng: s.lng }))
    : destinations.length > 1 ? destinations.map((d) => d.coordinates) : [];
  const showHint = (text: string) => (e: google.maps.MapMouseEvent) => e.latLng && setHint({ pos: e.latLng.toJSON(), text });

  return (
    <APIProvider apiKey={GOOGLE_MAPS.apiKey} language="en" region="ZM">
      <FailureWatch onFail={onFail} />
      <div className={`w-full ${className}`}>
        <Map
          mapId={GOOGLE_MAPS.mapId}
          defaultBounds={ZAMBIA}
          gestureHandling="cooperative"
          streetViewControl={false}
          mapTypeControl
          mapTypeControlOptions={{ mapTypeIds: ["roadmap", "hybrid"] }}
          fullscreenControl={false}
          clickableIcons={false}
          onClick={() => { setOpenId(null); setHint(null); }}
          style={{ width: "100%", height: "100%" }}
        >
          <Fit points={fitPoints} />

          {showRoads && EDGES.map((e, i) => {
            const a = nodeById(e.a)!, b = nodeById(e.b)!;
            return <Line key={i} path={[a, b].map((n) => ({ lat: n.lat, lng: n.lng }))} color={SURFACE_STYLE[e.surface].color} weight={3} opacity={0.6} dashed={e.seasonal}
              onClick={showHint(`${a.name} – ${b.name}: ${e.km} km, ${SURFACE_STYLE[e.surface].label.toLowerCase()}${e.seasonal ? " (dry season only)" : ""}`)} />;
          })}

          {routes.flat().map((l, i) => (
            <Line key={`r${i}`} path={legPath(l)} color={SURFACE_STYLE[l.surface].color} weight={6} opacity={0.9} dashed={l.seasonal}
              onClick={showHint(`${l.from.name} → ${l.to.name}: ${l.km} km`)} />
          ))}

          {showFuel && NODES.map((n) => (
            <AdvancedMarker key={n.id} position={{ lat: n.lat, lng: n.lng }} title={`${n.name}: ${n.fuel ? "fuel available" : "no reliable fuel"}`} anchorPoint={["50%", "50%"]}>
              <div className={`h-3 w-3 rounded-full border-2 border-white shadow ${n.fuel ? "bg-brand-green" : "bg-gray-400"}`} />
            </AdvancedMarker>
          ))}

          <DestinationMarkers destinations={destinations} cluster={cluster} openId={openId} setOpenId={setOpenId} />

          {stops.map((s, i) => (
            <AdvancedMarker key={`s${i}`} position={{ lat: s.lat, lng: s.lng }} title={s.title} anchorPoint={["50%", "50%"]} zIndex={1000}>
              <div className={`tz-stop${s.start ? " start" : ""}`}>{s.label}</div>
            </AdvancedMarker>
          ))}

          {hint && (
            <InfoWindow position={hint.pos} onCloseClick={() => setHint(null)} headerDisabled>
              <div className="pr-1 font-sans text-xs text-ink">{hint.text}</div>
            </InfoWindow>
          )}
        </Map>
      </div>
    </APIProvider>
  );
}
