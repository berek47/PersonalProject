import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Emblem } from "@/components/ui/Logo";
import { FacebookIcon, InstagramIcon, TelegramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { site } from "@/lib/site";
import { Newsletter } from "./Newsletter";

const cols = [
  {
    title: "Shop",
    links: [
      ["Women", "/collections/women"],
      ["Men", "/collections/men"],
      ["Wedding", "/collections/wedding"],
      ["New Arrivals", "/collections/new-arrivals"],
      ["Lookbook", "/lookbook"],
    ],
  },
  {
    title: "Customer Care",
    links: [
      ["Contact Us", "/contact"],
      ["Shipping & Delivery", "/info/shipping"],
      ["Returns & Exchanges", "/info/returns"],
      ["Size Guide", "/info/size-guide"],
      ["FAQ", "/info/faq"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Our Story", "/our-story"],
      ["Craftsmanship", "/info/craftsmanship"],
      ["Sustainability", "/info/sustainability"],
      ["Careers", "/info/careers"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Terms & Conditions", "/info/terms"],
      ["Privacy Policy", "/info/privacy"],
      ["Refund Policy", "/info/refund"],
    ],
  },
] as const;

export const socialLinks = [
  { label: "Instagram", href: site.socials.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.socials.facebook, Icon: FacebookIcon },
  { label: "TikTok", href: site.socials.tiktok, Icon: TikTokIcon },
  { label: "Telegram", href: site.socials.telegram, Icon: TelegramIcon },
];

export function Footer() {
  return (
    <footer className="mt-auto">
      <Newsletter />
      <div className="border-t border-line bg-bg">
        <div className="container-lux grid grid-cols-2 gap-x-6 gap-y-10 py-16 md:grid-cols-4 md:gap-12 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Emblem className="h-11 w-11" />
              <span className="flex flex-col leading-none">
                <span className="whitespace-nowrap font-display text-lg tracking-[0.12em] text-text">YE HABESHA</span>
                <span className="mt-1 font-display text-[0.6rem] tracking-[0.5em] text-gold">LIBS</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[16rem] text-sm leading-relaxed text-muted">
              Handmade Ethiopian clothing for holidays, weddings and every day.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={`tel:${site.phoneRaw}`} className="flex items-center gap-2 text-text/85 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.6} /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 text-text/85 hover:text-gold">
                <Mail className="h-4 w-4 text-gold" strokeWidth={1.6} /> {site.email}
              </a>
            </div>
            <div className="mt-6 flex gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-line text-text/80 transition hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <p className="font-display text-xs tracking-[0.2em] text-text">{c.title.toUpperCase()}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-sm text-muted transition hover:text-gold">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-line">
          <div className="container-lux flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted sm:flex-row">
            <p>© 2026 Ye Habesha Libs. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <span>Order easily via</span>
              {[
                { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
                { label: "Telegram", href: site.socials.telegram, Icon: TelegramIcon },
              ].map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 text-text/80 hover:border-gold hover:text-gold">
                  <Icon className="h-3.5 w-3.5" /> {label}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="flex items-center gap-1.5 rounded border border-line px-2.5 py-1.5 text-text/80 hover:border-gold hover:text-gold">
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
