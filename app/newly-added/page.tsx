import { ALL_TOOLS, categoryCounts } from "@/lib/tools";
import { ToolsExplorer } from "@/components/tools-explorer";

export const metadata = {
  title: "Newly Added",
  description: "The latest AI tools added to Future Tools.",
};

export default function NewlyAddedPage() {
  const sorted = [...ALL_TOOLS]
    .sort((a, b) =>
      (b.published_at ?? "").localeCompare(a.published_at ?? ""),
    )
    .slice(0, 120);
  const categories = categoryCounts();

  return (
    <div className="bg-radial-hero">
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Fresh
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          Newly Added Tools
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          The most recent tools added to the directory — sorted by publish date.
        </p>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <ToolsExplorer tools={sorted} categories={categories} />
      </section>
    </div>
  );
}
