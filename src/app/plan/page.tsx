import { Suspense } from "react";
import { PageHeader } from "@/components/Footer";
import { getDestinations, getOperators, getStays, getTours } from "@/lib/repo";
import Planner from "./Planner";

export const metadata = { title: "Trip planner" };

export default async function PlanPage() {
  const [destinations, stays, tours, operators] = await Promise.all([getDestinations(), getStays(), getTours(), getOperators()]);
  return (
    <>
      <PageHeader eyebrow="Itinerary" title="Plan your trip"
        intro="Choose your stops and nights. We'll work out the route, driving days, fuel, season warnings and a rough budget, then suggest places to stay and things to do." />
      <Suspense>
        <Planner destinations={destinations} stays={stays} tours={tours} operators={operators.map((o) => ({ id: o.id, name: o.name }))} />
      </Suspense>
    </>
  );
}
