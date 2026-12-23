import { getOperators } from "@/lib/repo";
import { OperatorCard } from "@/components/Cards";
import { PageHeader } from "@/components/Footer";

export const metadata = { title: "Tour operators" };

export default async function OperatorsPage() {
  const operators = [...(await getOperators())].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHeader eyebrow="Planner" title="Tour operators" intro="Zambian tour operators and the safaris and activities they run. Demo listings: details are not yet verified." />
      <div className="container-app mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {operators.map((o) => <OperatorCard key={o.id} o={o} />)}
      </div>
    </>
  );
}
