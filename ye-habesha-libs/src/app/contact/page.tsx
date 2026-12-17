import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/shop/PageHero";
import { ContactForm } from "@/components/shop/ContactForm";
import { site } from "@/lib/site";
import { TelegramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = { title: "Contact Us", description: "Questions about custom orders, sizing or delivery." };

const channels = [
  { Icon: Phone, label: "Call us", value: site.phone, href: `tel:${site.phoneRaw}` },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: site.phone, href: site.whatsapp },
  { Icon: TelegramIcon, label: "Telegram", value: "Message us on Telegram", href: site.socials.telegram },
  { Icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
];

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Customer Care" title="Contact Us" blurb="Ask about custom orders, sizing or wedding fittings. We answer every message ourselves." />
      <section className="container-lux grid gap-10 py-20 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {channels.map(({ Icon, label, value, href }, i) => (
            <Reveal key={label} delay={i * 0.07}>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="card-lux group flex items-center gap-5 p-6 transition hover:border-gold">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line-strong text-gold transition group-hover:bg-gold group-hover:text-on-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-muted">{label}</span>
                  <span className="mt-1 block break-all font-serif text-xl">{value}</span>
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.15} className="card-lux p-8 md:p-10">
          <p className="eyebrow">Message us</p>
          <h2 className="mt-3 font-serif text-3xl">How can we help?</h2>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
