"use client";
// Full-screen brand loader shown between pages ("Zambia Moves You" logo).
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/config";

const MIN_MS = 650;   // long enough for the brand to register, short enough not to annoy
const MAX_MS = 10000; // never trap the user behind the overlay

export function BrandLoader({ visible = true }: { visible?: boolean }) {
  const [src, setSrc] = useState(BRAND.loadingLogo);
  return (
    <div
      aria-hidden={!visible}
      role="status"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white transition-opacity duration-300 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Zambia Moves You" onError={() => setSrc(BRAND.fallbackLogo)} className="tz-pulse h-auto max-h-40 w-56 object-contain" />
      <div className="mt-8 h-1 w-40 overflow-hidden rounded-full bg-brand-green-light">
        <div className="tz-bar h-full w-2/5 rounded-full bg-gradient-to-r from-brand-green to-brand-orange" />
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export default function PageLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [show, setShow] = useState(false);
  const started = useRef(0);

  useEffect(() => {
    const start = () => { started.current = Date.now(); setShow(true); };
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      start();
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (form.dataset.loader === "off" || (form.method && form.method.toLowerCase() !== "get")) return;
      start();
    };
    // Capture phase: Next.js <Link>/<Form> call preventDefault() in React's own
    // handlers, so a normal bubbling listener would see every navigation as cancelled.
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => { document.removeEventListener("click", onClick, true); document.removeEventListener("submit", onSubmit, true); };
  }, []);

  // Route changed → hide (after the minimum display time).
  useEffect(() => {
    const wait = Math.max(0, MIN_MS - (Date.now() - started.current));
    const t = setTimeout(() => setShow(false), wait);
    return () => clearTimeout(t);
  }, [pathname, searchParams]);

  useEffect(() => {
    if (!show) return;
    const t = setTimeout(() => setShow(false), MAX_MS);
    return () => clearTimeout(t);
  }, [show]);

  return <BrandLoader visible={show} />;
}
