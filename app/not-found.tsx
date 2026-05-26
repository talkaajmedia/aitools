import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-radial-hero">
      <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6 lg:px-8">
        <p className="font-display text-7xl font-bold text-accent">404</p>
        <h1 className="mt-3 font-display text-2xl font-semibold text-foreground sm:text-3xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-muted">
          The tool, category, or page you&apos;re looking for doesn&apos;t exist (yet).
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-violet-500/20 transition hover:bg-accent-strong"
        >
          Back to the directory
        </Link>
      </div>
    </div>
  );
}
