import { PageHeader } from "@/components/Footer";
import { CONTACT_GROUPS } from "@/data/contacts";

export const metadata = { title: "Important contacts" };

export default function ContactsPage() {
  return (
    <>
      <PageHeader eyebrow="Planner" title="Important contacts" intro="Save these before you travel. Numbers come from the linked sources and have not been test-called, so please confirm them." />
      <div className="container-app mt-6 space-y-8">
        {CONTACT_GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="mb-1 text-lg font-extrabold">{g.title}</h2>
            {g.note && <p className="mb-3 rounded-xl bg-brand-orange-light p-3 text-sm text-brand-orange-dark">{g.note}</p>}
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.contacts.map((c) => (
                <li key={c.name} className="card flex flex-col p-4">
                  <h3 className="font-bold">{c.name}</h3>
                  <a href={`tel:${c.dial}`} className="mt-1 text-2xl font-extrabold text-brand-green">{c.number}</a>
                  {c.note && <p className="mt-1 flex-1 text-sm text-gray-600">{c.note}</p>}
                  <a href={c.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 text-xs text-gray-400 hover:underline">Source: {new URL(c.sourceUrl).hostname.replace("www.", "")} ↗</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
