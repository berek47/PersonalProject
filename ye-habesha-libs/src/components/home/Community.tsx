import Image from "next/image";
import { Send } from "lucide-react";
import { site } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "./SectionHeading";

const shots = [1, 2, 3, 4].map((n) => `/images/community/community-${n}.webp`);

export function Community() {
  return (
    <section className="container-lux pb-20">
      <SectionHeading title="From Our Community" />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-[repeat(4,1fr)_1.4fr]">
        {shots.map((src, i) => (
          <Reveal key={src} delay={i * 0.08} className="group relative aspect-[4/3] overflow-hidden rounded-md border border-line">
            <Image src={src} alt="Customers wearing Ye Habesha Libs" fill sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 20vw" className="object-cover transition-transform duration-[1.4s] ease-lux group-hover:scale-110" />
            <div className="absolute inset-0 bg-gold/0 transition duration-500 group-hover:bg-gold/10" />
          </Reveal>
        ))}
        <Reveal delay={0.35} className="col-span-2 md:col-span-4 lg:col-span-1">
          <a
            href={site.socials.telegram}
            target="_blank"
            rel="noreferrer"
            className="group flex h-full min-h-28 items-center justify-center gap-3 rounded-md border border-line-strong px-4 xl:gap-4 xl:px-6 text-gold transition hover:border-gold hover:bg-gold/10"
          >
            <Send className="h-7 w-7 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.3} />
            <span className="font-display text-sm leading-snug tracking-[0.14em]">
              VIEW MORE ON
              <br />
              TELEGRAM
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
