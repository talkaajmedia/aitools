import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ToolsExplorer } from "@/components/tools-explorer";
import { NewsletterCallout } from "@/components/newsletter-callout";
import {
  CATEGORIES,
  categoryCounts,
  getCategoryName,
  getToolsByCategory,
} from "@/lib/tools";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return CATEGORIES.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = getCategoryName(slug);
  if (!name) return { title: "Category not found" };
  return {
    title: `${name} — Future Tools`,
    description: `Browse the best ${name} AI tools, curated by Future Tools.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const name = getCategoryName(slug);
  if (!name) notFound();
  const tools = getToolsByCategory(slug);
  const categories = categoryCounts();

  return (
    <div className="bg-radial-hero">
      <section className="mx-auto max-w-7xl px-4 pb-6 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:text-foreground">
            Tools
          </Link>
          <span className="mx-2 opacity-50">/</span>
          <span className="text-foreground">{name}</span>
        </nav>
        <div className="mt-5 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Category
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
            {name}
          </h1>
          <p className="max-w-2xl text-muted">
            {tools.length} AI {tools.length === 1 ? "tool" : "tools"} in{" "}
            {name}.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <ToolsExplorer
          tools={tools}
          categories={categories}
          initialCategory={slug}
        />
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <NewsletterCallout />
      </section>
    </div>
  );
}
