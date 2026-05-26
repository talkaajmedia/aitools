import Link from "next/link";
import { ToolsExplorer } from "@/components/tools-explorer";
import { NewsletterCallout } from "@/components/newsletter-callout";
import { ALL_TOOLS, categoryCounts } from "@/lib/tools";

export default function HomePage() {
  const categories = categoryCounts();

  return (
    <div className="bg-radial-hero">
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <div className="space-y-5">
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <span className="inline-flex size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(139,92,246,0.7)]" />
            Curated AI Directory
          </div>
          <h1 className="font-display text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
            AI Tools <span className="text-accent">Database</span>
          </h1>
          <p className="max-w-2xl text-base text-muted sm:text-lg">
            Browse {ALL_TOOLS.length.toLocaleString()} AI tools across{" "}
            {categories.length} categories. Search, filter, sort by popularity,
            and find the right tool for the job.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-muted">
            <Link
              href="/newly-added"
              className="rounded-full border border-border bg-background-elevated/50 px-3 py-1.5 transition hover:border-accent hover:text-foreground"
            >
              ✨ Newly Added
            </Link>
            <Link
              href="/news"
              className="rounded-full border border-border bg-background-elevated/50 px-3 py-1.5 transition hover:border-accent hover:text-foreground"
            >
              📰 AI News
            </Link>
            <Link
              href="/glossary"
              className="rounded-full border border-border bg-background-elevated/50 px-3 py-1.5 transition hover:border-accent hover:text-foreground"
            >
              📚 Glossary
            </Link>
            <Link
              href="/submit-a-tool"
              className="rounded-full border border-border bg-background-elevated/50 px-3 py-1.5 transition hover:border-accent hover:text-foreground"
            >
              + Submit a Tool
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <ToolsExplorer tools={ALL_TOOLS} categories={categories} />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <NewsletterCallout />
      </section>
    </div>
  );
}
