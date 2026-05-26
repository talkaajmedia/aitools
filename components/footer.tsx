import Link from "next/link";
import { Logo } from "./logo";

const SOCIAL = [
  { href: "https://youtube.com/@mreflow", label: "YouTube" },
  { href: "https://x.com/mreflow", label: "X" },
  { href: "https://instagram.com/", label: "Instagram" },
  { href: "https://www.threads.com/", label: "Threads" },
  { href: "https://www.linkedin.com/", label: "LinkedIn" },
  { href: "https://www.tiktok.com/", label: "TikTok" },
];

const SITE_LINKS = [
  { href: "/news", label: "AI News" },
  { href: "/", label: "Tools" },
  { href: "/newly-added", label: "Newly Added" },
  { href: "/glossary", label: "Glossary" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/faq", label: "FAQ" },
  { href: "/submit-a-tool", label: "Submit a Tool" },
];

const LEGAL = [
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-background-elevated/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm text-muted">
            The pulse of AI. Curated tools, news, and picks for the next wave of
            AI-powered creators.
          </p>
        </div>

        <FooterColumn title="Site" links={SITE_LINKS} />
        <FooterColumn title="Social" links={SOCIAL} external />
        <FooterColumn title="Legal" links={LEGAL} />
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Future Tools. Inspired by futuretools.io.</p>
          <p>
            Built with <span className="text-foreground">Next.js</span> &amp;{" "}
            <span className="text-foreground">Tailwind CSS</span>.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
  external,
}: {
  title: string;
  links: { href: string; label: string }[];
  external?: boolean;
}) {
  return (
    <div>
      <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-foreground">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5 text-sm text-muted">
        {links.map((link) => (
          <li key={`${title}-${link.href}`}>
            {external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
