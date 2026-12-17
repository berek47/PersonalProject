import { EthiopianCross, KnotIcon, LaurelIcon, ParcelIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/ui/Reveal";

const items = [
  { Icon: LaurelIcon, title: "Premium Quality", sub: "Finest Fabrics" },
  { Icon: KnotIcon, title: "Handcrafted", sub: "With Care" },
  { Icon: EthiopianCross, title: "Ethiopian Heritage", sub: "Timeless Tradition" },
  { Icon: ParcelIcon, title: "Secure Shipping", sub: "Worldwide Delivery" },
];

export function TrustBar() {
  return (
    <section className="border-b border-line bg-bg-alt">
      <div className="container-lux grid grid-cols-2 gap-y-8 py-8 lg:grid-cols-4">
        {items.map(({ Icon, title, sub }, i) => (
          <Reveal key={title} delay={i * 0.08} className={`flex items-center justify-center gap-4 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <Icon className="h-10 w-10 shrink-0 text-gold" />
            <div>
              <p className="font-display text-[0.72rem] tracking-[0.14em] text-text">{title.toUpperCase()}</p>
              <p className="mt-1 text-xs text-muted">{sub}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
