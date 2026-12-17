/** Ethiopian-inspired geometric lattice used as decorative edging. */
export function TibebPattern({ className = "", id = "tibeb", opacity = 0.5 }: { className?: string; id?: string; opacity?: number }) {
  return (
    <svg className={className} aria-hidden width="100%" height="100%">
      <defs>
        <pattern id={id} width="44" height="44" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="var(--gold)" strokeWidth="1" opacity={opacity}>
            <path d="M22 2 L42 22 L22 42 L2 22 Z" />
            <path d="M22 10 L34 22 L22 34 L10 22 Z" />
            <path d="M22 17 L27 22 L22 27 L17 22 Z" fill="var(--gold)" fillOpacity="0.35" />
            <path d="M0 0 L6 6 M44 0 L38 6 M0 44 L6 38 M44 44 L38 38" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Thin ornamental divider: line, diamond, line */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 text-gold ${className}`} aria-hidden>
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold" />
      <svg viewBox="0 0 10 10" className="h-2 w-2">
        <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="currentColor" />
      </svg>
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}
