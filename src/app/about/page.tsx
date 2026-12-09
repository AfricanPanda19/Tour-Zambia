import { PageHeader } from "@/components/Footer";
import { BRAND, EXCHANGE, FUEL } from "@/lib/config";

export const metadata = { title: "About this demo" };

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="About Tour Zambia" intro="A demo of an all-in-one travel companion for Zambia, built to go with zambiatourism.com." />
      <div className="container-app prose mt-8 max-w-3xl space-y-6 text-gray-700">
        <section>
          <h2 className="text-lg font-bold text-ink">What's in this demo</h2>
          <p>You can find accommodation, plan itineraries with drive times and season warnings, calculate fuel costs, and contact tour operators and transport providers. In this version, enquiries go by WhatsApp or email. Bookings through the app will come later.</p>
        </section>
        <section>
          <h2 className="text-lg font-bold text-ink">About the data</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Listings use real Zambian place and business names to make the demo realistic, but <strong>descriptions, prices and facilities are placeholders</strong> and haven't been checked with the providers. Each listing shows its status.</li>
            <li>Prices are shown in Kwacha. Where a provider charges in US dollars, the dollar amount is what you pay. The Kwacha figure is an approximation at K{EXCHANGE.usdToZmw}/US$ ({EXCHANGE.source}, {EXCHANGE.asOf}).</li>
            <li>Fuel prices: {FUEL.source}. Base prices: petrol K{FUEL.base.petrol}/L, diesel K{FUEL.base.diesel}/L, with surcharges in remote provinces.</li>
            <li>Road distances and drive times are approximate.</li>
          </ul>
        </section>
        <section id="providers">
          <h2 className="text-lg font-bold text-ink">For lodges, tour operators and transport providers</h2>
          <p>In production, providers will claim and manage their own listings, set prices in ZMW or USD, and choose how travellers reach them: an enquiry, a booking request, or live booking connected to their reservation system.</p>
        </section>
        <p><a className="font-semibold text-brand-green hover:underline" href={BRAND.parentSite} target="_blank" rel="noopener noreferrer">Visit zambiatourism.com ↗</a></p>
      </div>
    </>
  );
}
