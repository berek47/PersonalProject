import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.5 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V10.4H7.8v3h2.6V21h3.1z" />
  </svg>
);

export const TikTokIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.2v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.6a5.9 5.9 0 0 0-.8-.1 5.8 5.8 0 1 0 5.8 5.8V9a7.4 7.4 0 0 0 4.3 1.4V7.2a4.3 4.3 0 0 1-3.2-1.4z" />
  </svg>
);

export const TelegramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" {...p}>
    <path d="M21.5 3.5 2.8 10.7c-.8.3-.8 1.4 0 1.7l4.6 1.6 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.7 3.5c.6.4 1.4.1 1.6-.6L22.9 5c.2-1-.6-1.8-1.4-1.5z" />
    <path d="m7.4 14 10.1-6.6-7.9 8" />
  </svg>
);

export const WhatsAppIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" {...p}>
    <path d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8z" strokeLinejoin="round" />
    <path
      d="M8.6 7.6c.3-.6.6-.6 1-.6h.6c.2 0 .4.1.5.4l.8 1.9c.1.2 0 .5-.1.6l-.6.7c-.1.2-.2.4 0 .6.4.7 1.6 2 2.9 2.5.2.1.4 0 .6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.3.3.5 0 .9-.6 2-1.7 2.1-1 .1-2.6-.2-4.6-1.9-2-1.8-2.9-3.6-3.1-4.6-.1-.9.2-1.6.5-2z"
      fill="currentColor"
      stroke="none"
    />
  </svg>
);

/** Stylised Ethiopian processional cross */
export const EthiopianCross = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...p}>
    <circle cx="24" cy="24" r="19" />
    <path d="M24 9v30M9 24h30" />
    <path d="M24 16l8 8-8 8-8-8z" />
    <circle cx="24" cy="9" r="2.6" />
    <circle cx="24" cy="39" r="2.6" />
    <circle cx="9" cy="24" r="2.6" />
    <circle cx="39" cy="24" r="2.6" />
    <path d="M14 14l4 4M34 14l-4 4M14 34l4-4M34 34l-4-4" />
  </svg>
);

export const KnotIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...p}>
    <path d="M24 6l7 7-7 7-7-7zM24 28l7 7-7 7-7-7zM13 17l7 7-7 7-7-7zM35 17l7 7-7 7-7-7z" />
    <path d="M17 13l-4 4M31 13l4 4M17 35l-4-4M31 35l4-4" />
    <circle cx="24" cy="24" r="3" />
  </svg>
);

export const LaurelIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M24 13l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.6-4.8 2.6.9-5.4-3.9-3.8 5.4-.8z" />
    <path d="M12 14c-3 5-3 12 1 17s10 7 11 7M36 14c3 5 3 12-1 17s-10 7-11 7" />
    <path d="M10 20c2 0 4 1 4 3M9 27c2-.5 4 0 5 2M13 33c1.5-1 3.5-1 5 .5M38 20c-2 0-4 1-4 3M39 27c-2-.5-4 0-5 2M35 33c-1.5-1-3.5-1-5 .5" />
  </svg>
);

export const ParcelIcon = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" {...p}>
    <path d="M24 6l16 8v20l-16 8-16-8V14z" />
    <path d="M8 14l16 8 16-8M24 22v20M16 10l16 8v7" />
    <path d="M30 31l3-1.5M30 35l5-2.5" />
  </svg>
);
