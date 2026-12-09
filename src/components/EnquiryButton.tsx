"use client";
// "Connect" flow: a short form, then hand-off by WhatsApp or email.
// When a listing switches to booking.mode "request"/"instant", this component
// is where the submit goes to our API / the booking adapter instead.
import { useState } from "react";
import { channelsFor, type EnquiryDetails } from "@/lib/booking";
import type { BookingConfig, Contact } from "@/lib/types";

export function EnquiryButton({ name, contact, booking, label = "Enquire now", compact = false }: {
  name: string; contact: Contact; booking: BookingConfig; label?: string; compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [d, setD] = useState<EnquiryDetails>({ name: "", guests: 2 });
  const channels = channelsFor(name, contact, d);
  const viaDesk = channels.every((c) => c.viaDesk || c.kind === "website");

  const save = () => {
    try {
      const all = JSON.parse(localStorage.getItem("tz-enquiries") ?? "[]");
      all.unshift({ listing: name, ...d, at: new Date().toISOString(), mode: booking.mode });
      localStorage.setItem("tz-enquiries", JSON.stringify(all.slice(0, 50)));
    } catch { /* storage unavailable */ }
  };

  return (
    <>
      <button onClick={() => setOpen(true)} className={compact ? "btn-ghost px-3 py-1.5 text-xs" : "btn-accent w-full sm:w-auto"}>{label}</button>
      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 sm:items-center" onClick={() => setOpen(false)}>
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-bold">Enquire</h2>
                <p className="text-sm text-gray-500">{name}</p>
              </div>
              <button onClick={() => setOpen(false)} className="rounded-full p-1 text-gray-400 hover:bg-gray-100" aria-label="Close">✕</button>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="col-span-2"><label className="label">Your name</label><input className="input" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} /></div>
              <div className="col-span-2"><label className="label">Phone (optional)</label><input className="input" inputMode="tel" placeholder="+260 9…" value={d.phone ?? ""} onChange={(e) => setD({ ...d, phone: e.target.value })} /></div>
              <div><label className="label">From</label><input type="date" className="input" value={d.startDate ?? ""} onChange={(e) => setD({ ...d, startDate: e.target.value })} /></div>
              <div><label className="label">To</label><input type="date" className="input" value={d.endDate ?? ""} onChange={(e) => setD({ ...d, endDate: e.target.value })} /></div>
              <div><label className="label">Guests</label><input type="number" min={1} className="input" value={d.guests} onChange={(e) => setD({ ...d, guests: Math.max(1, +e.target.value) })} /></div>
              <div className="col-span-2"><label className="label">Message</label><textarea rows={3} className="input" value={d.message ?? ""} onChange={(e) => setD({ ...d, message: e.target.value })} /></div>
            </div>
            {viaDesk && (
              <p className="mt-3 rounded-xl bg-brand-orange-light p-3 text-xs text-brand-orange-dark">
                We haven't verified this provider's contact details yet. WhatsApp lets you choose who to send the message to; email goes to the Tour Zambia desk.
              </p>
            )}
            <div className="mt-4 grid grid-cols-2 gap-2">
              {channels.map((c) => (
                <a key={c.kind} href={c.href} target="_blank" rel="noopener noreferrer" onClick={save}
                  className={c.kind === "whatsapp" ? "btn-primary" : "btn-ghost"}>
                  {c.label}
                </a>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] text-gray-400">Tour Zambia connects you with providers. Bookings and payments are agreed directly with them.</p>
          </div>
        </div>
      )}
    </>
  );
}
