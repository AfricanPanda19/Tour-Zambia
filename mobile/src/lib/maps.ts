import { Linking } from "react-native";

type Point = { lat: number; lng: number };
const pt = (p: Point) => `${p.lat},${p.lng}`;

/** Google Maps directions link. Android opens it in the Google Maps app when it is installed. */
export function directionsUrl(destination: Point, origin?: Point) {
  return `https://www.google.com/maps/dir/?api=1&destination=${pt(destination)}&travelmode=driving${origin ? `&origin=${pt(origin)}` : ""}`;
}

export const openUrl = (url: string) => Linking.openURL(url).catch(() => undefined);
export const navigateTo = (destination: Point, origin?: Point) => openUrl(directionsUrl(destination, origin));
