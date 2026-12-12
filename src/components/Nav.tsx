"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DESTINATION_CATEGORIES } from "@/data/categories";
import { ACTIVITY_ITEMS } from "@/data/activities";
import { Logo } from "./Logo";

const TOP = [
  { href: "/destinations", label: "Destinations" },
  { href: "/map", label: "Map" },
  { href: "/activities", label: "Activities" },
  { href: "/stay", label: "Stay" },
  { href: "/logistics", label: "Transport" },
  { href: "/plan", label: "Plan a trip" },
  { href: "/fuel", label: "Fuel calculator" },
];

const BOTTOM = [
  { href: "/", label: "Home", icon: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  { href: "/destinations", label: "Destinations", icon: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm4.2-14.2-2.1 6.3-6.3 2.1 2.1-6.3z" },
  { href: "/stay", label: "Stay", icon: "M3 18v-6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6M3 18h18M3 18v2m18-2v2M7 9V6h4v3" },
  { href: "/activities", label: "Activities", icon: "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" },
  { href: "/plan", label: "Plan", icon: "M8 2v4m8-4v4M3 9h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" },
  { href: "/fuel", label: "Fuel", icon: "M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M14 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8l-3-3M7 7h4" },
];

const SECTIONS: Record<string, string[]> = { "/activities": ["/activities", "/tours", "/ceremonies", "/operators"] };
const active = (path: string, href: string) =>
  href === "/" ? path === "/" : (SECTIONS[href] ?? [href]).some((h) => path.startsWith(h));

function SearchLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/search" className={`rounded-full p-2 text-gray-600 hover:bg-gray-50 hover:text-brand-green ${className}`} aria-label="Search">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
    </Link>
  );
}

export function Header() {
  const path = usePathname();
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="h-1 bg-gradient-to-r from-brand-green via-brand-green to-brand-orange" />
      <div className="container-app flex h-16 items-center justify-between gap-4">
        {/* Menus on the left; search, logo and name on the right. On phones the menus
            live in the bottom bar, so search takes the left slot. */}
        <SearchLink className="lg:hidden" />
        <nav className="-ml-3 hidden items-center gap-1 lg:flex">
          {TOP.map((l) => l.href === "/destinations" ? (
            <DropdownMenu key={l.href} href={l.href} label={l.label} active={active(path, l.href)} allLabel="All destination types"
              items={DESTINATION_CATEGORIES.map((c) => ({ href: `/destinations/${c.slug}`, label: c.label, icon: c.icon, gradient: c.gradient }))} />
          ) : l.href === "/activities" ? (
            <DropdownMenu key={l.href} href={l.href} label={l.label} active={active(path, l.href)} allLabel="All activities" items={ACTIVITY_ITEMS} />
          ) : (
            <Link key={l.href} href={l.href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition ${active(path, l.href) ? "bg-brand-green-light text-brand-green-dark" : "text-gray-600 hover:text-brand-green"}`}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SearchLink className="hidden lg:block" />
          <Logo />
        </div>
      </div>
    </header>
  );
}

type MenuItem = { href: string; label: string; icon: string; gradient: readonly [string, string] | readonly string[] };

/** A header item with a dropdown. Opens on hover or keyboard focus; clicking the
 *  item itself still goes to its overview page. */
function DropdownMenu({ href, label, active, items, allLabel }: { href: string; label: string; active: boolean; items: readonly MenuItem[]; allLabel: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => setOpen(false), [path]); // close after navigating
  const show = () => { clearTimeout(closeTimer.current); setOpen(true); };
  const hide = () => { closeTimer.current = setTimeout(() => setOpen(false), 120); }; // small grace period crossing the gap

  return (
    <div className="relative" onMouseEnter={show} onMouseLeave={hide}
      onFocus={show} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) hide(); }}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <Link href={href} aria-haspopup="true" aria-expanded={open}
        className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium transition ${active ? "bg-brand-green-light text-brand-green-dark" : "text-gray-600 hover:text-brand-green"}`}>
        {label}
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={`transition ${open ? "rotate-180" : ""}`} aria-hidden><path d="m6 9 6 6 6-6" /></svg>
      </Link>
      <div className={`absolute left-0 top-full z-50 pt-2 transition ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
        <ul className="w-80 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl">
          {items.map((it) => (
            <li key={it.href}>
              <Link href={it.href} onClick={() => setOpen(false)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition hover:bg-brand-green-light ${path === it.href ? "bg-brand-green-light font-semibold text-brand-green-dark" : "text-ink"}`}>
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-base" style={{ background: `linear-gradient(135deg, ${it.gradient[0]}, ${it.gradient[1]})` }}>{it.icon}</span>
                <span className="font-medium leading-snug">{it.label}</span>
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-gray-100 pt-1">
            <Link href={href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-semibold text-brand-green hover:bg-brand-green-light">{allLabel} →</Link>
          </li>
        </ul>
      </div>
    </div>
  );
}

export function BottomNav() {
  const path = usePathname();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-100 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      <ul className="grid grid-cols-6">
        {BOTTOM.map((l) => {
          const on = active(path, l.href);
          return (
            <li key={l.href}>
              <Link href={l.href} className={`flex flex-col items-center gap-0.5 py-2 text-[10.5px] font-medium tracking-tight max-[359px]:text-[9.5px] ${on ? "text-brand-green" : "text-gray-500"}`}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={on ? 2.2 : 1.8} strokeLinecap="round" strokeLinejoin="round"><path d={l.icon} /></svg>
                {l.label}
                <span className={`h-0.5 w-5 rounded-full ${on ? "bg-brand-orange" : "bg-transparent"}`} />
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
