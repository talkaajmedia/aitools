import Image from "next/image";
import Link from "next/link";
import { Tool } from "@/lib/tools";
import { PricingBadge } from "./pricing-badge";

export function ToolCard({ tool }: { tool: Tool }) {
  const primaryCategory = tool.categories[0];
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-border/80 bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent/60 hover:bg-card-hover">
      <Link
        href={`/tools/${tool.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${tool.name}`}
      />
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-background-elevated ring-1 ring-border">
          {tool.logo_url ? (
            <Image
              src={tool.logo_url}
              alt={`${tool.name} logo`}
              width={48}
              height={48}
              className="size-12 object-cover"
              unoptimized
            />
          ) : (
            <span className="text-sm font-bold text-muted">
              {tool.name.slice(0, 1)}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="truncate font-display text-base font-semibold text-foreground">
                {tool.name}
              </h3>
              {tool.is_matts_pick ? (
                <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-amber-300/15 via-rose-300/15 to-violet-400/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-300/20">
                  ★ Matt&apos;s Pick
                </span>
              ) : null}
            </div>
            <a
              href={tool.website_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${tool.name} website`}
              className="relative z-20 grid size-8 place-items-center rounded-full text-muted transition hover:bg-accent/15 hover:text-accent"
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
                <path d="M7 17 17 7" />
                <path d="M8 7h9v9" />
              </svg>
            </a>
          </div>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted">
            {tool.description}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <PricingBadge tier={tool.pricing_tier} />
          {primaryCategory ? (
            <span className="inline-flex items-center text-xs text-muted">
              {primaryCategory.name}
            </span>
          ) : null}
        </div>
        <button
          type="button"
          className="relative z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-background-elevated px-2.5 py-1 text-xs font-semibold text-muted transition hover:border-accent/60 hover:text-foreground"
          aria-label={`Upvotes for ${tool.name}: ${tool.upvotes}`}
          tabIndex={-1}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-3.5"
          >
            <path d="m18 15-6-6-6 6" />
          </svg>
          {tool.upvotes}
        </button>
      </div>
    </article>
  );
}
