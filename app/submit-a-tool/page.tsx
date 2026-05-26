"use client";

import { useState } from "react";

export default function SubmitToolPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-2xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Contribute
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          Submit a tool
        </h1>
        <p className="mt-3 text-muted">
          Built or discovered something cool? Tell us about it. We&apos;ll
          review and add it to the directory.
        </p>

        {submitted ? (
          <div className="mt-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-300">
            <h2 className="font-display text-lg font-semibold">
              Thanks for submitting!
            </h2>
            <p className="mt-2 text-sm">
              We received your submission. We&apos;ll review it shortly and
              email you if it&apos;s a fit.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-4 rounded-2xl border border-border/80 bg-card p-6"
          >
            <Field
              id="name"
              label="Tool name"
              placeholder="e.g. SureThing"
              required
            />
            <Field
              id="website"
              label="Website URL"
              type="url"
              placeholder="https://example.com"
              required
            />
            <Field
              id="email"
              label="Your email"
              type="email"
              placeholder="you@example.com"
              required
            />
            <div className="space-y-1.5">
              <label
                htmlFor="description"
                className="text-xs font-semibold uppercase tracking-wide text-muted"
              >
                Short description
              </label>
              <textarea
                id="description"
                rows={4}
                required
                placeholder="A tool to..."
                className="w-full rounded-xl border border-border bg-background-elevated/70 px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="category"
                label="Primary category"
                placeholder="e.g. Productivity"
              />
              <Field
                id="pricing"
                label="Pricing model"
                placeholder="Free / Freemium / Paid / Open Source"
              />
            </div>
            <div className="pt-2">
              <button
                type="submit"
                className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:bg-accent-strong"
              >
                Submit for review
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="text-xs font-semibold uppercase tracking-wide text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-border bg-background-elevated/70 px-3 py-2 text-sm text-foreground placeholder:text-muted outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
      />
    </div>
  );
}
