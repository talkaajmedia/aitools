export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about Future Tools.",
};

const FAQS: Array<{ q: string; a: string }> = [
  {
    q: "What is Future Tools?",
    a: "Future Tools is a curated directory of AI tools across 29 categories. It's designed to help builders, marketers, and creators quickly find the right tool for a given job.",
  },
  {
    q: "How are tools added?",
    a: "Anyone can submit a tool via the Submit a Tool page. Submissions are reviewed for quality, freshness, and category fit before being published.",
  },
  {
    q: "How often is the directory updated?",
    a: "New tools are added regularly. The newsletter goes out twice a week with the newest additions, the coolest tools, and the most important AI news.",
  },
  {
    q: "Are the tools paid?",
    a: "Tools span the full spectrum — free, freemium, paid, and open source. Use the filters on the home page to narrow down by pricing.",
  },
  {
    q: "What are Matt's Picks?",
    a: "Matt's Picks are personally curated favorites — tools considered standout based on usefulness, novelty, and overall craft.",
  },
  {
    q: "Can I get listed?",
    a: "Yes. Head to the Submit a Tool page and fill out the form. Approved submissions appear in the directory and may be featured in the newsletter.",
  },
];

export default function FAQPage() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Help
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          Frequently asked questions
        </h1>
        <p className="mt-3 text-muted">
          The most common questions about Future Tools.
        </p>
        <div className="mt-8 space-y-3">
          {FAQS.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-2xl border border-border/80 bg-card p-5 transition open:border-accent/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-foreground">
                {faq.q}
                <span className="grid size-7 place-items-center rounded-full bg-background-elevated text-muted transition group-open:rotate-45 group-open:bg-accent group-open:text-white">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
