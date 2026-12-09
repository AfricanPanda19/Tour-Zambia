import { EXCHANGE } from "./config";
import type { Price } from "./types";

const zmw = new Intl.NumberFormat("en-ZM", { maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });

export const formatZMW = (n: number) => `K${zmw.format(Math.round(n))}`;
export const formatUSD = (n: number) => `US$${usd.format(Math.round(n))}`;

export function toZmw(price: Price): number {
  return price.currency === "ZMW" ? price.amount : price.amount * EXCHANGE.usdToZmw;
}

/**
 * Kwacha first. For USD-priced listings the USD figure is the real charge and
 * the Kwacha figure is an approximation.
 */
export function describePrice(price: Price) {
  if (price.currency === "ZMW") {
    return { primary: formatZMW(price.amount), secondary: null as string | null, approx: false };
  }
  return {
    primary: `≈ ${formatZMW(toZmw(price))}`,
    secondary: `Charged in USD: ${formatUSD(price.amount)}`,
    approx: true,
  };
}
