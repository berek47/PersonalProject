import { products } from "@/lib/products";
import { ProductCard } from "@/components/shop/ProductCard";
import { SectionHeading } from "./SectionHeading";

export function NewArrivals() {
  const items = products.filter((p) => p.isNew).slice(0, 4);
  return (
    <section className="container-lux py-20">
      <SectionHeading title="New Arrivals" href="/collections/new-arrivals" />
      <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {items.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
      </div>
    </section>
  );
}
