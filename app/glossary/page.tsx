export const metadata = {
  title: "AI Glossary",
  description: "A practical glossary of common AI terms.",
};

const TERMS: Array<{ term: string; definition: string }> = [
  {
    term: "Agent",
    definition:
      "An autonomous AI system that can plan, take actions, and use tools to accomplish a goal.",
  },
  {
    term: "Diffusion Model",
    definition:
      "A type of generative model that produces images by progressively denoising a random signal — the engine behind tools like Midjourney and Stable Diffusion.",
  },
  {
    term: "Embedding",
    definition:
      "A numerical representation of data (text, images, audio) that captures its semantic meaning — used for search, clustering, and retrieval.",
  },
  {
    term: "Fine-tuning",
    definition:
      "Training an existing model on a smaller, specific dataset to adapt it to a particular task or style.",
  },
  {
    term: "LLM",
    definition:
      "Large Language Model — a model trained on massive text corpora that can generate, summarize, and reason about text.",
  },
  {
    term: "Multimodal",
    definition:
      "A model that handles multiple input/output types — e.g., text, image, audio — in a unified way.",
  },
  {
    term: "Prompt",
    definition:
      "The natural-language instruction or context given to a model to elicit a desired response.",
  },
  {
    term: "RAG",
    definition:
      "Retrieval-Augmented Generation — combining an LLM with a search step over private/custom data so answers are grounded in real sources.",
  },
  {
    term: "Token",
    definition:
      "The unit a language model reads and writes — roughly a word or a fragment of a word.",
  },
  {
    term: "Tool Use",
    definition:
      "When an LLM can call out to functions or external APIs (search, code, calendars) instead of only generating text.",
  },
];

export default function GlossaryPage() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Reference
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-foreground sm:text-5xl">
          AI Glossary
        </h1>
        <p className="mt-3 max-w-2xl text-muted">
          A short, opinionated glossary of the AI terms you&apos;ll run into
          most often.
        </p>
        <dl className="mt-8 grid gap-3 sm:grid-cols-2">
          {TERMS.map((term) => (
            <div
              key={term.term}
              className="rounded-2xl border border-border/80 bg-card p-5"
            >
              <dt className="font-display text-base font-semibold text-foreground">
                {term.term}
              </dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">
                {term.definition}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
