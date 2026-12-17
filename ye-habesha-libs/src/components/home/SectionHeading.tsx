import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Ornament } from "@/components/ui/Pattern";
import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({ title, eyebrow, href, linkLabel = "View all" }: { title: string; eyebrow?: string; href?: string; linkLabel?: string }) {
  return (
    <Reveal className="relative mb-10 flex flex-col items-center text-center">
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      <Ornament className="mt-4" />
      {href && (
        <Link href={href} className="link-gold mt-5 sm:absolute sm:bottom-1 sm:right-0 sm:mt-0">
          {linkLabel} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </Reveal>
  );
}
