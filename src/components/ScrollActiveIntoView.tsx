"use client";
import { useEffect } from "react";

/** Scrolls a horizontally scrolling chip row so the selected chip is visible (phones). */
export function ScrollActiveIntoView({ selector, deps }: { selector: string; deps: unknown }) {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(selector);
    const row = el?.closest("nav");
    if (!el || !row) return;
    const left = el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2;
    row.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [selector, deps]);
  return null;
}
