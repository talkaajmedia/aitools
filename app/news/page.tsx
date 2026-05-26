export const metadata = {
  title: "AI News",
  description: "The latest AI news, curated by Future Tools.",
};

const STORIES = [
  {
    title: "OpenAI ships a new round of agent capabilities",
    summary:
      "New tool-use APIs, faster tokens, and a refreshed assistant runtime — what changes for builders.",
    tag: "Industry",
    date: "Today",
  },
  {
    title: "Open-source video models close the gap",
    summary:
      "A new wave of community models hit ~1080p with motion that finally looks coherent.",
    tag: "Models",
    date: "Yesterday",
  },
  {
    title: "Why every product is shipping a copilot",
    summary:
      "From Figma to Notion to your IDE — copilots are the new keyboard shortcut.",
    tag: "Product",
    date: "This week",
  },
  {
    title: "The agent economy is here, kind of",
    summary:
      "Agents that book travel, file taxes, and run your inbox. The real story is what they break.",
    tag: "Trend",
    date: "This week",
  },
  {
    title: "Voice models you can actually trust",
    summary:
      "A short tour through the new generation of TTS models that finally sound human.",
    tag: "Audio",
    date: "Last week",
  },
  {
    title: "Image models go to college",
    summary:
      "Charts, diagrams, scientific figures — generative art crosses into the boring stuff.",
    tag: "Art",
    date: "Last week",
  },
];

export default function NewsPage() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          The Pulse of AI
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          AI News
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          A short, opinionated reading list of the most important AI news.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STORIES.map((story) => (
            <article
              key={story.title}
              className="rounded-2xl border border-border/80 bg-card p-5 transition hover:-translate-y-0.5 hover:border-accent/60"
            >
              <div className="flex items-center justify-between text-xs text-muted">
                <span className="rounded-full bg-accent/15 px-2 py-0.5 font-semibold uppercase tracking-wide text-accent">
                  {story.tag}
                </span>
                <span>{story.date}</span>
              </div>
              <h2 className="mt-3 font-display text-lg font-semibold text-foreground">
                {story.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {story.summary}
              </p>
              <span className="mt-3 inline-flex items-center text-xs font-semibold text-accent">
                Read more →
              </span>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
