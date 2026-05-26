"use client";

import { useState } from "react";

export function NewsletterCallout() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  }

  return (
    <section className="rounded-2xl bg-newsletter px-6 py-6 md:px-10 md:py-7">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-3.5"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            Newsletter
          </p>
          <h3 className="font-display text-xl font-semibold text-foreground md:text-2xl">
            The Twice-Weekly AI Briefing
          </h3>
          <p className="max-w-xl text-sm text-muted">
            Join 230,000+ readers getting the latest AI news and coolest tools
            every Wednesday and Friday.
          </p>
        </div>
        {submitted ? (
          <div className="rounded-full bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-400 ring-1 ring-emerald-500/30">
            You&apos;re in. Check your inbox.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-md items-center gap-2 rounded-full border border-border bg-background-elevated/60 p-1 backdrop-blur"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              aria-label="Email address"
              className="flex-1 bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-muted outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:bg-accent-strong"
            >
              Subscribe Free
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
