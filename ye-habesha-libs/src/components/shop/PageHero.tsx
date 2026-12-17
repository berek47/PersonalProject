import Image from "next/image";
import { Ornament, TibebPattern } from "@/components/ui/Pattern";

export function PageHero({ eyebrow, title, blurb, image }: { eyebrow: string; title: string; blurb?: string; image?: string }) {
  return (
    <section className="grain relative isolate overflow-hidden border-b border-line">
      {image && (
        <>
          <Image src={image} alt="" fill preload sizes="100vw" className="-z-20 object-cover object-[70%_30%] opacity-90" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-bg via-bg/80 to-bg/20" />
        </>
      )}
      {!image && <TibebPattern id="ph" opacity={0.25} className="absolute inset-0 -z-10 [mask-image:radial-gradient(circle_at_center,black,transparent_70%)]" />}
      <div className={`container-lux flex flex-col ${image ? "items-start py-24 md:py-32" : "items-center py-20 text-center"}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 font-serif text-[clamp(2.6rem,5.5vw,4.5rem)] leading-none">{title}</h1>
        <Ornament className="mt-6" />
        {blurb && <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">{blurb}</p>}
      </div>
    </section>
  );
}
