// Links that open turn-by-turn directions in the Google Maps app or website.
// Uses Google's public Maps URLs, which need no API key and cost nothing.
type Point = { lat: number; lng: number };
const fmt = (p: Point) => `${p.lat},${p.lng}`;

/** Google Maps URLs allow up to 9 waypoints. */
export const MAX_WAYPOINTS = 9;

export function googleDirectionsUrl(destination: Point, opts: { origin?: Point; waypoints?: Point[] } = {}) {
  const q = new URLSearchParams({ api: "1", destination: fmt(destination), travelmode: "driving" });
  if (opts.origin) q.set("origin", fmt(opts.origin)); // omitted = start from the user's current location
  if (opts.waypoints?.length) q.set("waypoints", opts.waypoints.slice(0, MAX_WAYPOINTS).map(fmt).join("|"));
  return `https://www.google.com/maps/dir/?${q.toString()}`;
}
