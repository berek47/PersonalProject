import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/shop/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { EthiopianCross, KnotIcon, LaurelIcon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "Our Story", description: "Who we are and how our clothes are made." };

const values = [
  { Icon: KnotIcon, title: "Hand-embroidered tibeb", text: "Every border is stitched by hand, using the patterns and crosses our grandmothers would recognise." },
  { Icon: LaurelIcon, title: "Fabrics that breathe", text: "Light handwoven cotton and chiffon that drape well and hold up through years of holidays and weddings." },
  { Icon: EthiopianCross, title: "Traditional shapes, modern fit", text: "We keep the silhouettes and symbols of habesha dress and adjust the cut to fit the way people dress now." },
];

export default function OurStoryPage() {
  return (
    <>
      <PageHero eyebrow="About us" title="Our Story" blurb="Habesha clothing, made by hand for a new generation." image="/images/collections/women.webp" />
      <section className="container-lux grid items-center gap-12 py-20 md:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-md border border-line">
          <Image src="/images/story.webp" alt="Gold tibeb embroidery close-up" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Ye Habesha Libs</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight">Why we started</h2>
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            <p>
              <em className="text-text">Ye Habesha Libs</em> means “Habesha clothing”. We make the clothes our families wear to holidays, weddings and coffee ceremonies, for people
              who want to wear them proudly wherever they live.
            </p>
            <p>
              Each kemis, netela and tunic is made by hand, from the weave of the cotton to the last stitch of the tibeb, and checked before it leaves us.
            </p>
          </div>
          <Link href="/shop" className="btn-gold mt-8">
            Shop the collection
          </Link>
        </Reveal>
      </section>
      <section className="border-y border-line bg-bg-alt py-20">
        <div className="container-lux grid gap-4 md:grid-cols-3 lg:gap-6">
          {values.map(({ Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1} className="card-lux p-8 md:p-6 lg:p-8">
              <Icon className="h-12 w-12 text-gold" />
              <h3 className="mt-6 text-balance font-serif text-2xl md:text-xl lg:text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="container-lux grid gap-4 py-20 md:grid-cols-3">
        {["/images/community/community-3.webp", "/images/collections/wedding.webp", "/images/community/community-1.webp"].map((src, i) => (
          <Reveal key={src} delay={i * 0.1} className="relative aspect-[4/5] overflow-hidden rounded-md border border-line">
            <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.5s] hover:scale-105" />
          </Reveal>
        ))}
      </section>
    </>
  );
}
