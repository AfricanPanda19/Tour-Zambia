import type { DataSource } from "@/lib/types";

const LABEL: Record<DataSource, string> = {
  placeholder: "Demo listing",
  "public-info": "Demo · unverified",
  scraped: "Public info · unverified",
  provider: "Verified by provider",
};

export function DemoBadge({ source, verified }: { source: DataSource; verified: boolean }) {
  if (verified) return <span className="chip">✓ Verified</span>;
  return <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-gray-500">{LABEL[source]}</span>;
}
