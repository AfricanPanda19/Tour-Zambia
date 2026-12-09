// "List & connect" today, bookings tomorrow.
//
// Demo: every listing has booking.mode = "enquiry". The traveller fills a short
// form and we hand them off to the provider via WhatsApp / email / phone.
//
// Production path (no data reshaping needed):
//   1. mode "request": POST the same EnquiryDetails to our API, store it, notify the
//      provider; the provider confirms in a dashboard; payment by mobile money / card.
//   2. mode "instant": register a BookingAdapter (e.g. for a lodge reservation
//      system such as ResRequest or NightsBridge, or an operator's own API), set
//      listing.booking.adapter + externalRef, and checkAvailability/createBooking
//      go live for that listing only.
import type { BookingConfig, Contact } from "./types";

export interface EnquiryDetails {
  name: string;
  phone?: string;
  startDate?: string;
  endDate?: string;
  guests: number;
  message?: string;
}

export interface BookingAdapter {
  id: string;
  checkAvailability(externalRef: string, start: string, end: string, guests: number): Promise<{ available: boolean; price?: number; currency?: string }>;
  createBooking(externalRef: string, details: EnquiryDetails): Promise<{ reference: string; status: "pending" | "confirmed" }>;
}

const adapters = new Map<string, BookingAdapter>();
export const registerAdapter = (a: BookingAdapter) => adapters.set(a.id, a);
export const adapterFor = (cfg: BookingConfig) => (cfg.adapter ? adapters.get(cfg.adapter) ?? null : null);

/** Fallback while a provider's contact details are unverified: requests go to the Tour Zambia desk. */
export const DESK: Contact = {
  email: "enquiries@tourzambia.example", // placeholder address
};

export function buildEnquiryText(listingName: string, d: EnquiryDetails) {
  const lines = [
    `Hello, I found ${listingName} on Tour Zambia and would like to enquire.`,
    `Name: ${d.name}`,
    d.phone && `Phone: ${d.phone}`,
    d.startDate && `Dates: ${d.startDate}${d.endDate ? ` to ${d.endDate}` : ""}`,
    `Guests: ${d.guests}`,
    d.message && `Message: ${d.message}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export interface Channel { kind: "whatsapp" | "email" | "phone" | "website"; label: string; href: string; viaDesk: boolean }

export function channelsFor(listingName: string, contact: Contact, d?: EnquiryDetails): Channel[] {
  const text = d ? buildEnquiryText(listingName, d) : `Hello, I found ${listingName} on Tour Zambia and would like more information.`;
  const enc = encodeURIComponent(text);
  const out: Channel[] = [];
  // Without a verified number, wa.me/?text lets the traveller pick who to send it to.
  out.push({ kind: "whatsapp", label: "WhatsApp", href: `https://wa.me/${contact.whatsapp ?? ""}?text=${enc}`, viaDesk: !contact.whatsapp });
  const email = contact.email ?? DESK.email!;
  out.push({ kind: "email", label: "Email", href: `mailto:${email}?subject=${encodeURIComponent(`Enquiry: ${listingName}`)}&body=${enc}`, viaDesk: !contact.email });
  if (contact.phone) out.push({ kind: "phone", label: "Call", href: `tel:${contact.phone}`, viaDesk: false });
  if (contact.website) out.push({ kind: "website", label: "Website", href: contact.website, viaDesk: false });
  return out;
}
