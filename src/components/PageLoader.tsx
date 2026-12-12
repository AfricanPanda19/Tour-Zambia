"use client";
// "Zambia Moves You" brand loader. Shown only:
//  1. while the site first loads (it is part of the server HTML, so it appears instantly),
//  2. when a page change is slow (likely a poor connection), and
//  3. while the device is offline.
// Normal page changes are seamless: the current page stays until the next one is ready.
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/config";

const INITIAL_MIN_MS = 450; // let the brand register on first load
const SLOW_AFTER_MS = 1500; // a page change slower than this shows the loader
const SLOW_MAX_MS = 15000;  // never trap the user behind the overlay

type Mode = "initial" | "slow" | "offline" | null;

export function BrandLoader({ visible = true, initial = false, message, action }: {
  visible?: boolean; initial?: boolean; message?: string; action?: { label: string; onClick: () => void };
}) {
  const [src, setSrc] = useState(BRAND.loadingLogo);
  return (
    <div
      aria-hidden={!visible}
      role="status"
      aria-live="polite"
      className={`${initial ? "tz-initial " : ""}fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white px-6 text-center transition-opacity duration-300 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="Zambia Moves You" onError={() => setSrc(BRAND.fallbackLogo)} className="tz-pulse h-auto max-h-40 w-56 object-contain" />
      <div className="mt-8 h-1 w-40 overflow-hidden rounded-full bg-brand-green-light">
        <div className="tz-bar h-full w-2/5 rounded-full bg-gradient-to-r from-brand-green to-brand-orange" />
      </div>
      {message ? <p className="mt-5 max-w-xs text-sm font-medium text-gray-600">{message}</p> : <span className="sr-only">Loading…</span>}
      {action && <button onClick={action.onClick} className="btn-ghost mt-4 py-2">{action.label}</button>}
    </div>
  );
}

/** Reports route changes. Kept in its own Suspense boundary because useSearchParams
 *  makes its subtree client-only, and the loader itself must be in the server HTML. */
function RouteWatcher({ onChange }: { onChange: () => void }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => { onChange(); }, [pathname, searchParams, onChange]);
  return null;
}

export default function PageLoader() {
  const [mode, setMode] = useState<Mode>("initial");
  const [offlineDismissed, setOfflineDismissed] = useState(false);
  const slowTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const maxTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const clearTimers = () => { clearTimeout(slowTimer.current); clearTimeout(maxTimer.current); };

  // 1. Initial load: hide once the app is interactive.
  useEffect(() => {
    const t = setTimeout(() => setMode((m) => (m === "initial" ? null : m)), Math.max(0, INITIAL_MIN_MS - performance.now()));
    return () => clearTimeout(t);
  }, []);

  // 2. Slow page changes: start a timer on navigation and only show if it fires.
  useEffect(() => {
    const begin = () => {
      clearTimers();
      slowTimer.current = setTimeout(() => {
        setMode((m) => m ?? "slow");
        maxTimer.current = setTimeout(() => setMode((m) => (m === "slow" ? null : m)), SLOW_MAX_MS);
      }, SLOW_AFTER_MS);
    };
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || !a.href) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.search === location.search) return;
      begin();
    };
    const onSubmit = (e: SubmitEvent) => {
      const form = e.target as HTMLFormElement;
      if (form.dataset.loader === "off" || (form.method && form.method.toLowerCase() !== "get")) return;
      begin();
    };
    // Capture phase: Next.js <Link>/<Form> call preventDefault() in React's own
    // handlers, so a normal bubbling listener would see every navigation as cancelled.
    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      clearTimers();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  const onRouteChange = useCallback(() => {
    clearTimers();
    setMode((m) => (m === "slow" ? null : m));
  }, []);

  // 3. Offline: show until the connection returns (or the user chooses to carry on).
  useEffect(() => {
    const offline = () => { setOfflineDismissed(false); setMode("offline"); };
    const online = () => setMode((m) => (m === "offline" ? null : m));
    if (!navigator.onLine) offline();
    window.addEventListener("offline", offline);
    window.addEventListener("online", online);
    return () => { window.removeEventListener("offline", offline); window.removeEventListener("online", online); };
  }, []);

  const visible = mode !== null && !(mode === "offline" && offlineDismissed);
  return (
    <>
      <Suspense fallback={null}><RouteWatcher onChange={onRouteChange} /></Suspense>
      <BrandLoader
        visible={visible}
        initial={mode === "initial"}
        message={mode === "slow" ? "Slow connection. Still loading…" : mode === "offline" ? "You're offline. We'll carry on as soon as you're back online." : undefined}
        action={mode === "offline" ? { label: "Browse saved pages", onClick: () => setOfflineDismissed(true) } : undefined}
      />
    </>
  );
}
