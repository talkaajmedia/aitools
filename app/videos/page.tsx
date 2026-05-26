export const metadata = {
  title: "Videos",
  description: "AI walkthroughs, tutorials, and updates.",
};

const VIDEOS = [
  {
    title: "Hands-on with the latest AI agent",
    duration: "12 min",
    tag: "Tutorial",
  },
  {
    title: "Build a workflow that automates research",
    duration: "8 min",
    tag: "Workflow",
  },
  {
    title: "Five tools worth your time this week",
    duration: "6 min",
    tag: "Roundup",
  },
  {
    title: "Voice cloning, ethically",
    duration: "10 min",
    tag: "Deep Dive",
  },
  {
    title: "Vibe coding with the new IDE wave",
    duration: "14 min",
    tag: "Hands-on",
  },
  {
    title: "What changed in image models last month",
    duration: "9 min",
    tag: "Roundup",
  },
];

export default function VideosPage() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Watch
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          Videos
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          Short, useful AI walkthroughs and roundups.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VIDEOS.map((video) => (
            <article
              key={video.title}
              className="overflow-hidden rounded-2xl border border-border/80 bg-card transition hover:-translate-y-0.5 hover:border-accent/60"
            >
              <div className="grid aspect-video w-full place-items-center bg-gradient-to-br from-indigo-500/20 via-violet-500/15 to-fuchsia-500/15 text-white">
                <svg viewBox="0 0 24 24" fill="currentColor" className="size-12 opacity-80">
                  <path d="M8 5v14l11-7-11-7z" />
                </svg>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span className="rounded-full bg-accent/15 px-2 py-0.5 font-semibold uppercase tracking-wide text-accent">
                    {video.tag}
                  </span>
                  <span>{video.duration}</span>
                </div>
                <h2 className="mt-3 font-display text-base font-semibold text-foreground">
                  {video.title}
                </h2>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
