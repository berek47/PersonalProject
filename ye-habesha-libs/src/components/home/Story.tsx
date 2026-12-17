import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function Story() {
  return (
    <section className="container-lux py-20">
      <Reveal className="card-lux relative grid overflow-hidden md:grid-cols-[2fr_3fr]">
        <div className="relative flex flex-col justify-center gap-5 p-8 md:p-14">
          <span className="absolute left-0 top-1/2 h-24 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-gold to-transparent" />
          <span className="absolute left-[-3px] top-1/2 h-1.5 w-1.5 -translate-y-1/2 rotate-45 bg-gold" />
          <h2 className="section-title">Made With Meaning</h2>
          <p className="max-w-sm leading-relaxed text-muted">
            Every piece starts as handwoven cotton and is finished with tibeb embroidered by hand. We make the clothes our families wear to holidays, weddings and coffee ceremonies.
          </p>
          <Link href="/our-story" className="link-gold">
            Learn our story <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="relative min-h-[300px] overflow-hidden md:min-h-[380px]">
          <Image src="/images/story.webp" alt="Hands touching gold tibeb embroidery" fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover transition-transform duration-[2s] ease-lux hover:scale-105" />
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-surface to-transparent max-md:hidden" />
        </div>
      </Reveal>
    </section>
  );
}
