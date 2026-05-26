import Link from "next/link";

export function Logo({ size = 32 }: { size?: number }) {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <span
        aria-hidden
        className="grid place-items-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-fuchsia-500 shadow-lg shadow-violet-500/30 ring-1 ring-white/10"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-[60%] text-white"
        >
          <path
            d="M6 22 L14 6 L18 14 L26 14 L18 22 Z"
            fill="currentColor"
            opacity="0.9"
          />
          <path
            d="M14 6 L18 14 L18 22"
            stroke="white"
            strokeOpacity="0.5"
            strokeWidth="1.2"
          />
        </svg>
      </span>
      <span className="font-display text-base font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
        Future Tools
      </span>
    </Link>
  );
}
