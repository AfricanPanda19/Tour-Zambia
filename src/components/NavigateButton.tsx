import { googleDirectionsUrl } from "@/lib/directions";

type Point = { lat: number; lng: number };

export function NavigateButton({ destination, origin, waypoints, label = "Navigate in Google Maps", className = "btn-ghost" }: {
  destination: Point; origin?: Point; waypoints?: Point[]; label?: string; className?: string;
}) {
  return (
    <a href={googleDirectionsUrl(destination, { origin, waypoints })} target="_blank" rel="noopener noreferrer" className={className}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 11l19-9-9 19-2-8-8-2z" /></svg>
      {label}
    </a>
  );
}
