"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ToolCard } from "./tool-card";
import { pricingKey, Tool, ToolCategory } from "@/lib/tools";

const PRICING_FILTERS: { id: string; label: string; match: string[] }[] = [
  { id: "free", label: "Free", match: ["free"] },
  { id: "freemium", label: "Freemium", match: ["freemium"] },
  { id: "paid", label: "Paid", match: ["paid"] },
  { id: "open_source", label: "Open Source", match: ["open_source", "github"] },
  { id: "matts_pick", label: "Matt's Picks", match: [] },
];

const FILTER_MAP: Record<string, string[]> = Object.fromEntries(
  PRICING_FILTERS.filter((filter) => filter.match.length).map((filter) => [
    filter.id,
    filter.match,
  ]),
);

type SortOption = "newest" | "oldest" | "popular" | "name";

const SORTS: { value: SortOption; label: string }[] = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "popular", label: "Most Popular" },
  { value: "name", label: "A — Z" },
];

const PAGE_SIZE = 24;

export function ToolsExplorer({
  tools,
  categories,
  initialCategory,
}: {
  tools: Tool[];
  categories: Array<ToolCategory & { count: number }>;
  initialCategory?: string;
}) {
  const [query, setQueryState] = useState("");
  const [activeFilters, setActiveFiltersState] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategoryState] = useState<string | null>(
    initialCategory ?? null,
  );
  const [sort, setSortState] = useState<SortOption>("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [showCategories, setShowCategories] = useState(false);

  function setQuery(value: string) {
    setQueryState(value);
    setVisibleCount(PAGE_SIZE);
  }

  function setActiveFilters(updater: (prev: Set<string>) => Set<string>) {
    setActiveFiltersState((prev) => updater(prev));
    setVisibleCount(PAGE_SIZE);
  }

  function setActiveCategory(slug: string | null) {
    setActiveCategoryState(slug);
    setVisibleCount(PAGE_SIZE);
  }

  function setSort(value: SortOption) {
    setSortState(value);
    setVisibleCount(PAGE_SIZE);
  }

  const filtered = useMemo(() => {
    let result = tools;

    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (tool) =>
          tool.name.toLowerCase().includes(q) ||
          tool.description.toLowerCase().includes(q) ||
          tool.categories.some((category) =>
            category.name.toLowerCase().includes(q),
          ),
      );
    }

    if (activeFilters.size) {
      const pricingFilters = Array.from(activeFilters).filter(
        (filter) => filter !== "matts_pick",
      );
      const allowedTiers = new Set(
        pricingFilters.flatMap((filter) => FILTER_MAP[filter] ?? []),
      );
      result = result.filter((tool) => {
        const toolTier = pricingKey(tool.pricing_tier);
        const pricingPass =
          pricingFilters.length === 0 ? true : allowedTiers.has(toolTier);
        const mattsPass = activeFilters.has("matts_pick")
          ? tool.is_matts_pick
          : true;
        return pricingPass && mattsPass;
      });
    }

    if (activeCategory) {
      result = result.filter((tool) =>
        tool.categories.some((category) => category.slug === activeCategory),
      );
    }

    const sorted = [...result];
    if (sort === "newest") {
      sorted.sort((a, b) =>
        (b.published_at ?? "").localeCompare(a.published_at ?? ""),
      );
    } else if (sort === "oldest") {
      sorted.sort((a, b) =>
        (a.published_at ?? "").localeCompare(b.published_at ?? ""),
      );
    } else if (sort === "popular") {
      sorted.sort((a, b) => b.upvotes - a.upvotes);
    } else if (sort === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    }
    return sorted;
  }, [tools, query, activeFilters, activeCategory, sort]);

  const visible = filtered.slice(0, visibleCount);

  function toggleFilter(id: string) {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function selectCategory(slug: string | null) {
    setActiveCategory(slug);
    setShowCategories(false);
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search AI tools..."
            aria-label="Search tools"
            className="w-full rounded-2xl border border-border bg-background-elevated/70 py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted/80 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRICING_FILTERS.map((filter) => {
            const isActive = activeFilters.has(filter.id);
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => toggleFilter(filter.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
                  isActive
                    ? "border-accent bg-accent text-white shadow-md shadow-violet-500/25"
                    : "border-border bg-background-elevated/50 text-muted hover:border-accent/50 hover:text-foreground"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-border bg-background-elevated/40">
          <button
            type="button"
            onClick={() => setShowCategories((value) => !value)}
            className="flex w-full items-center justify-between gap-2 px-4 py-3 text-sm font-medium text-foreground"
          >
            <span className="flex items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-4 text-accent"
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              Categories
              {activeCategory ? (
                <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[11px] text-accent">
                  {categories.find((c) => c.slug === activeCategory)?.name}
                </span>
              ) : (
                <span className="text-muted">All</span>
              )}
            </span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={`size-4 text-muted transition-transform ${
                showCategories ? "rotate-180" : ""
              }`}
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          {showCategories ? (
            <div className="grid grid-cols-2 gap-1.5 border-t border-border/60 p-3 sm:grid-cols-3 lg:grid-cols-4">
              <button
                type="button"
                onClick={() => selectCategory(null)}
                className={`rounded-lg px-3 py-2 text-left text-sm transition ${
                  activeCategory === null
                    ? "bg-accent/15 text-accent"
                    : "text-muted hover:bg-card-hover hover:text-foreground"
                }`}
              >
                All Categories
                <span className="ml-1 text-xs opacity-60">({tools.length})</span>
              </button>
              {categories.map((category) => (
                <button
                  key={category.slug}
                  type="button"
                  onClick={() => selectCategory(category.slug)}
                  className={`rounded-lg px-3 py-2 text-left text-sm transition ${
                    activeCategory === category.slug
                      ? "bg-accent/15 text-accent"
                      : "text-muted hover:bg-card-hover hover:text-foreground"
                  }`}
                >
                  {category.name}
                  <span className="ml-1 text-xs opacity-60">
                    ({category.count})
                  </span>
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          Showing{" "}
          <span className="font-semibold text-foreground">
            {Math.min(visibleCount, filtered.length)}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-foreground">
            {filtered.length}
          </span>{" "}
          tools
        </p>
        <div className="flex items-center gap-2 text-xs">
          <label htmlFor="sort" className="text-muted">
            Sort by
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
            aria-label="Sort tools"
            className="rounded-lg border border-border bg-background-elevated px-3 py-1.5 text-xs font-medium text-foreground outline-none focus:border-accent"
          >
            {SORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {visible.length === 0 ? (
        <EmptyState
          onReset={() => {
            setQuery("");
            setActiveFilters(() => new Set());
            setActiveCategory(null);
          }}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}

      {visibleCount < filtered.length ? (
        <div className="flex justify-center pt-6">
          <button
            type="button"
            onClick={() => setVisibleCount((value) => value + PAGE_SIZE)}
            className="rounded-full border border-border bg-background-elevated px-5 py-2.5 text-sm font-semibold text-foreground transition hover:border-accent hover:bg-accent/15 hover:text-accent"
          >
            Load more tools
          </button>
        </div>
      ) : null}
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-border/80 bg-background-elevated/40 p-10 text-center">
      <h3 className="font-display text-lg font-semibold text-foreground">
        No tools match your filters
      </h3>
      <p className="mt-2 text-sm text-muted">
        Try clearing your filters or searching for something different.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-strong"
      >
        Reset filters
      </button>
      <p className="mt-3 text-xs text-muted">
        Or{" "}
        <Link href="/submit-a-tool" className="text-accent hover:underline">
          submit a tool
        </Link>
        .
      </p>
    </div>
  );
}
