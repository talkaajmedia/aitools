import { pricingLabel, pricingClass } from "@/lib/tools";

export function PricingBadge({ tier }: { tier: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ring-1 ring-inset ${pricingClass(tier)}`}
    >
      {pricingLabel(tier)}
    </span>
  );
}
