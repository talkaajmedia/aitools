import { NewsletterCallout } from "@/components/newsletter-callout";

export const metadata = {
  title: "Newsletter",
  description: "Subscribe to The Twice-Weekly AI Briefing.",
};

const PERKS = [
  "AI news that actually matters, hand-picked twice a week",
  "Cool tools you haven't seen yet — before they go viral",
  "Real prompts, real workflows, real shortcuts",
  "Curated by humans, for humans",
];

export default function NewsletterPage() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            Newsletter
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
            The Twice-Weekly <span className="text-accent">AI Briefing</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Join 230,000+ readers getting the latest AI news and coolest tools
            every Wednesday and Friday.
          </p>
        </div>
        <div className="mt-8">
          <NewsletterCallout />
        </div>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {PERKS.map((perk) => (
            <li
              key={perk}
              className="flex items-start gap-3 rounded-2xl border border-border/80 bg-card p-4 text-sm text-foreground"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                ✓
              </span>
              {perk}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
