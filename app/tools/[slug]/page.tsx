import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ToolCard } from "@/components/tool-card";
import { PricingBadge } from "@/components/pricing-badge";
import { NewsletterCallout } from "@/components/newsletter-callout";
import {
  ALL_TOOLS,
  getRelatedTools,
  getToolBySlug,
} from "@/lib/tools";

type RouteParams = { slug: string };

export async function generateStaticParams(): Promise<RouteParams[]> {
  return ALL_TOOLS.slice(0, 100).map((tool) => ({ slug: tool.slug }));
}

export const dynamicParams = true;

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return { title: "Tool not found" };
  return {
    title: tool.name,
    description: tool.description,
    openGraph: {
      title: `${tool.name} — Future Tools`,
      description: tool.description,
      images: tool.logo_url ? [tool.logo_url] : undefined,
    },
  };
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = getRelatedTools(tool, 4);

  return (
    <article className="bg-radial-hero">
      <div className="mx-auto max-w-5xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pt-14">
        <nav className="text-sm text-muted">
          <Link href="/" className="hover:text-foreground">
            Tools
          </Link>
          <span className="mx-2 opacity-50">/</span>
          <span className="text-foreground">{tool.name}</span>
        </nav>

        <header className="mt-6 grid gap-6 rounded-3xl border border-border/80 bg-card p-6 md:grid-cols-[auto_1fr] md:gap-8 md:p-8">
          <div className="flex size-24 items-center justify-center overflow-hidden rounded-2xl bg-background-elevated ring-1 ring-border">
            {tool.logo_url ? (
              <Image
                src={tool.logo_url}
                alt={`${tool.name} logo`}
                width={120}
                height={120}
                className="size-24 object-cover"
                unoptimized
              />
            ) : (
              <span className="font-display text-3xl font-semibold text-muted">
                {tool.name.slice(0, 1)}
              </span>
            )}
          </div>
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <PricingBadge tier={tool.pricing_tier} />
              {tool.is_matts_pick ? (
                <span className="rounded-full bg-amber-300/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-300 ring-1 ring-amber-300/30">
                  Matt&apos;s Pick
                </span>
              ) : null}
              {tool.is_featured ? (
                <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-accent ring-1 ring-accent/30">
                  Featured
                </span>
              ) : null}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
              {tool.name}
            </h1>
            <p className="max-w-2xl text-base text-muted">{tool.description}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={tool.website_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:bg-accent-strong"
              >
                Visit website
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="M7 17 17 7" />
                  <path d="M8 7h9v9" />
                </svg>
              </a>
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background-elevated/70 px-4 py-2 text-sm font-medium text-foreground transition hover:border-accent hover:text-accent"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4"
                >
                  <path d="m18 15-6-6-6 6" />
                </svg>
                {tool.upvotes} upvotes
              </button>
              {tool.categories.length ? (
                <div className="flex flex-wrap items-center gap-1.5">
                  {tool.categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/category/${category.slug}`}
                      className="rounded-full border border-border bg-background-elevated/40 px-3 py-1 text-xs font-medium text-muted transition hover:border-accent hover:text-foreground"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </header>

        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 rounded-2xl border border-border/80 bg-card p-6">
            <h2 className="font-display text-lg font-semibold text-foreground">
              About {tool.name}
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              {tool.description} Discover how {tool.name} fits into the broader
              AI tool ecosystem on Future Tools — a curated directory of the
              most useful tools for builders, marketers, creators, and
              researchers.
            </p>
            <p className="text-sm leading-relaxed text-muted">
              The pricing tier is{" "}
              <span className="font-semibold text-foreground">
                {tool.pricing_tier}
              </span>
              . Browse similar tools below or hop over to the {" "}
              {tool.categories[0] ? (
                <Link
                  href={`/category/${tool.categories[0].slug}`}
                  className="text-accent hover:underline"
                >
                  {tool.categories[0].name}
                </Link>
              ) : (
                "directory"
              )}{" "}
              for more options.
            </p>
          </div>

          <aside className="rounded-2xl border border-border/80 bg-card p-6">
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-muted">
              At a glance
            </h3>
            <dl className="mt-3 space-y-3 text-sm">
              <Detail label="Pricing">
                <PricingBadge tier={tool.pricing_tier} />
              </Detail>
              <Detail label="Upvotes">
                <span className="font-semibold text-foreground">
                  {tool.upvotes}
                </span>
              </Detail>
              <Detail label="Published">
                <span className="text-foreground">
                  {tool.published_at
                    ? new Date(tool.published_at).toLocaleDateString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : "—"}
                </span>
              </Detail>
              <Detail label="Categories">
                <div className="flex flex-wrap gap-1.5">
                  {tool.categories.length ? (
                    tool.categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        className="rounded-full bg-background-elevated px-2 py-0.5 text-xs text-foreground ring-1 ring-border hover:ring-accent"
                      >
                        {category.name}
                      </Link>
                    ))
                  ) : (
                    <span className="text-muted">Uncategorized</span>
                  )}
                </div>
              </Detail>
            </dl>
          </aside>
        </section>

        {related.length ? (
          <section className="mt-10">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Explore Similar AI Tools
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((relatedTool) => (
                <ToolCard key={relatedTool.id} tool={relatedTool} />
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-10">
          <NewsletterCallout />
        </section>
      </div>
    </article>
  );
}

function Detail({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-border/60 pb-3 last:border-0 last:pb-0">
      <dt className="text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </dt>
      <dd className="text-right text-sm text-foreground">{children}</dd>
    </div>
  );
}
