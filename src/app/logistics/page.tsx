import { getDestinations, getLogistics } from "@/lib/repo";
import { LogisticsCard, SERVICE_LABEL } from "@/components/Cards";
import { EnquiryButton } from "@/components/EnquiryButton";
import { PageHeader } from "@/components/Footer";
import { Filters } from "@/components/Filters";

export const metadata = { title: "Transport & logistics" };

export default async function LogisticsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const [providers, destinations] = await Promise.all([getLogistics({ area: sp.area, service: sp.service }), getDestinations()]);
  return (
    <>
      <PageHeader eyebrow="Getting around" title="Transport & logistics" intro="Car and 4x4 hire, intercity buses, domestic flights, charters and transfers.">
        <Filters action="/logistics" fields={[
          { name: "service", label: "Service", value: sp.service, options: Object.entries(SERVICE_LABEL).map(([value, label]) => ({ value, label })) },
          { name: "area", label: "Area served", value: sp.area, options: destinations.map((d) => ({ value: d.id, label: d.name })) },
        ]} />
      </PageHeader>
      <div className="container-app mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {providers.map((l) => (
          <LogisticsCard key={l.id} l={l}><EnquiryButton compact name={l.name} contact={l.contact} booking={l.booking} label="Request quote" /></LogisticsCard>
        ))}
        {!providers.length && <p className="text-gray-500">No providers match those filters.</p>}
      </div>
    </>
  );
}
