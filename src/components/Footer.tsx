import Link from "next/link";
import { Logo } from "./Logo";
import { BRAND } from "@/lib/config";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-100 bg-gray-50/60 pb-24 lg:pb-8">
      <div className="container-app grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <Logo />
          <p className="mt-3 text-sm text-gray-600">{BRAND.tagline}.</p>
          <a href={BRAND.parentSite} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm font-medium text-brand-green hover:underline">zambiatourism.com ↗</a>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm">
          {[["/destinations", "Destinations"], ["/map", "Map"], ["/ceremonies", "Ceremonies calendar"], ["/stay", "Accommodation"], ["/tours", "Tours & activities"], ["/planner", "Planner"], ["/plan", "Trip planner"], ["/fuel", "Fuel calculator"], ["/logistics", "Transport"], ["/operators", "Tour operators"], ["/contacts", "Important contacts"], ["/about", "About this demo"]].map(([href, label]) => (
            <Link key={href} href={href} className="text-gray-600 hover:text-brand-green">{label}</Link>
          ))}
        </div>
        <p className="text-xs leading-relaxed text-gray-500">
          Demo version. Listings, prices, fuel prices and exchange rates are placeholders for demonstration and haven't been verified. Kwacha amounts for USD-priced services are approximate.
        </p>
      </div>
    </footer>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow?: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <div className="border-b border-gray-100 bg-gradient-to-b from-brand-green-light/60 to-white">
      <div className="container-app py-8 sm:py-10">
        {eyebrow && <div className="text-xs font-bold uppercase tracking-widest text-brand-orange">{eyebrow}</div>}
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
        {intro && <p className="mt-2 max-w-2xl text-gray-600">{intro}</p>}
        {children}
      </div>
    </div>
  );
}
