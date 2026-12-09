import type { BookingConfig, Currency, Price, PriceUnit } from "@/lib/types";

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const price = (amount: number, currency: Currency, unit: PriceUnit, note?: string): Price => ({ amount, currency, unit, note });

export const ENQUIRY: BookingConfig = { mode: "enquiry" };
