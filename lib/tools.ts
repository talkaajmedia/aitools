import data from "@/data/tools.json";

export type PricingTier = "free" | "freemium" | "paid" | "open source" | "unknown";

export type ToolCategory = {
  slug: string;
  name: string;
};

export type Tool = {
  id: string;
  slug: string;
  name: string;
  description: string;
  website_url: string;
  logo_url: string;
  pricing_tier: PricingTier;
  is_featured: boolean;
  is_matts_pick: boolean;
  upvotes: number;
  published_at: string;
  categories: ToolCategory[];
};

export type ToolsDataset = {
  categories: Record<string, string>;
  tools: Tool[];
};

const dataset = data as unknown as ToolsDataset;

export const ALL_TOOLS: Tool[] = dataset.tools;
export const CATEGORY_MAP: Record<string, string> = dataset.categories;

export const CATEGORIES: ToolCategory[] = Object.entries(dataset.categories).map(
  ([slug, name]) => ({ slug, name }),
);

export function getToolBySlug(slug: string): Tool | undefined {
  return ALL_TOOLS.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(slug: string): Tool[] {
  return ALL_TOOLS.filter((tool) =>
    tool.categories.some((category) => category.slug === slug),
  );
}

export function getCategoryName(slug: string): string | undefined {
  return CATEGORY_MAP[slug];
}

export function getCategoryCount(slug: string): number {
  return getToolsByCategory(slug).length;
}

export function getRelatedTools(tool: Tool, limit = 4): Tool[] {
  if (!tool.categories.length) return [];
  const primary = tool.categories[0].slug;
  return ALL_TOOLS.filter(
    (candidate) =>
      candidate.slug !== tool.slug &&
      candidate.categories.some((category) => category.slug === primary),
  )
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, limit);
}

export function getFeaturedTools(limit = 6): Tool[] {
  return ALL_TOOLS.filter((tool) => tool.is_featured)
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, limit);
}

export function getMattsPicks(limit = 8): Tool[] {
  return ALL_TOOLS.filter((tool) => tool.is_matts_pick)
    .sort((a, b) => b.upvotes - a.upvotes)
    .slice(0, limit);
}

export function getTopTools(limit = 12): Tool[] {
  return [...ALL_TOOLS].sort((a, b) => b.upvotes - a.upvotes).slice(0, limit);
}

export function categoryCounts(): Array<ToolCategory & { count: number }> {
  return CATEGORIES.map((category) => ({
    ...category,
    count: getToolsByCategory(category.slug).length,
  })).sort((a, b) => b.count - a.count);
}

export const PRICING_LABELS: Record<string, string> = {
  free: "Free",
  freemium: "Freemium",
  paid: "Paid",
  open_source: "Open Source",
  github: "Open Source",
  google_colab: "Notebook",
  unknown: "—",
};

const PRICING_CLASSES: Record<string, string> = {
  free: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/30",
  freemium: "bg-sky-500/10 text-sky-400 ring-sky-500/30",
  paid: "bg-violet-500/10 text-violet-300 ring-violet-500/30",
  open_source: "bg-amber-500/10 text-amber-300 ring-amber-500/30",
  github: "bg-amber-500/10 text-amber-300 ring-amber-500/30",
  google_colab: "bg-rose-500/10 text-rose-300 ring-rose-500/30",
  unknown: "bg-slate-500/10 text-slate-300 ring-slate-500/30",
};

export function pricingKey(tier: string | null | undefined): string {
  if (!tier) return "unknown";
  return tier.toLowerCase().replace(/[\s-]+/g, "_");
}

export function pricingLabel(tier: string | null | undefined): string {
  return PRICING_LABELS[pricingKey(tier)] ?? "—";
}

export function pricingClass(tier: string | null | undefined): string {
  return PRICING_CLASSES[pricingKey(tier)] ?? PRICING_CLASSES.unknown;
}
