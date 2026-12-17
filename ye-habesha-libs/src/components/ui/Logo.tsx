import Link from "next/link";

export function Emblem({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id="emblem-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--gold-2)" />
          <stop offset="0.5" stopColor="var(--gold-3)" />
          <stop offset="1" stopColor="var(--gold)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="url(#emblem-g)" strokeWidth="1.6" strokeLinejoin="round">
        <rect x="9" y="9" width="30" height="30" transform="rotate(45 24 24)" />
        <rect x="15.5" y="15.5" width="17" height="17" transform="rotate(45 24 24)" />
        <rect x="21" y="21" width="6" height="6" transform="rotate(45 24 24)" fill="url(#emblem-g)" />
        <path d="M24 3.5v9M24 35.5v9M3.5 24h9M35.5 24h9" />
        <rect x="21.2" y="7.7" width="5.6" height="5.6" transform="rotate(45 24 10.5)" />
        <rect x="21.2" y="34.7" width="5.6" height="5.6" transform="rotate(45 24 37.5)" />
        <rect x="7.7" y="21.2" width="5.6" height="5.6" transform="rotate(45 10.5 24)" />
        <rect x="34.7" y="21.2" width="5.6" height="5.6" transform="rotate(45 37.5 24)" />
      </g>
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="Ye Habesha Libs home">
      <Emblem className="h-9 w-9 shrink-0 sm:h-10 sm:w-10 transition-transform duration-700 ease-lux group-hover:rotate-90" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="whitespace-nowrap pt-0.5 font-display text-[1rem] tracking-[0.1em] text-gold-gradient sm:text-[1.15rem] sm:tracking-[0.12em]">YE HABESHA</span>
          <span className="mt-1 flex items-center gap-2 font-display text-[0.6rem] tracking-[0.5em] text-gold">
            <span className="h-px w-5 bg-gold/50" />
            LIBS
            <span className="h-px w-5 bg-gold/50" />
          </span>
        </span>
      )}
    </Link>
  );
}
