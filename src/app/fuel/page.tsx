import { PageHeader } from "@/components/Footer";
import FuelCalculator from "./FuelCalculator";
import { FUEL } from "@/lib/config";

export const metadata = { title: "Fuel cost calculator" };

export default async function FuelPage({ searchParams }: { searchParams: Promise<{ from?: string; to?: string }> }) {
  const sp = await searchParams;
  return (
    <>
      <PageHeader eyebrow="Road trip tools" title="Fuel cost calculator"
        intro={`Work out litres and Kwacha for any route in Zambia. Gravel and 4x4 tracks use more fuel, and remote provinces pay more at the pump. Prices effective ${FUEL.effectiveFrom} (placeholder).`} />
      <FuelCalculator initialFrom={sp.from ?? "lusaka"} initialTo={sp.to ?? "livingstone"} />
    </>
  );
}
