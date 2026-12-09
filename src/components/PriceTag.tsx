import { describePrice } from "@/lib/currency";
import { EXCHANGE } from "@/lib/config";
import type { Price } from "@/lib/types";

export function PriceTag({ price, from = true, size = "md" }: { price?: Price; from?: boolean; size?: "md" | "lg" }) {
  if (!price) return <span className="text-sm font-medium text-gray-500">Price on request</span>;
  const p = describePrice(price);
  return (
    <div className="leading-tight">
      <div className={size === "lg" ? "text-2xl font-extrabold text-ink" : "text-base font-bold text-ink"}>
        {from && <span className="mr-1 text-xs font-medium text-gray-500">from</span>}
        {p.primary}
        <span className="ml-1 text-xs font-normal text-gray-500">{price.unit}</span>
      </div>
      {p.secondary && (
        <div className="text-xs font-medium text-brand-orange-dark" title={`Approximate Kwacha at K${EXCHANGE.usdToZmw}/US$ (${EXCHANGE.asOf}). You'll be charged the USD amount.`}>
          {p.secondary}
        </div>
      )}
    </div>
  );
}
