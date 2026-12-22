import { DealsRow } from "@/components/home/DealsRow";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HomeTabs } from "@/components/home/HomeTabs";
import { RayonStrip } from "@/components/home/RayonStrip";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/data/products";

export default function HomePage() {
  // Ordre du catalogue de démonstration : pas de classement par popularité inventé.
  const discover = PRODUCTS.slice(0, 8);
  const selection = PRODUCTS.slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-3">
      <RayonStrip />
      <HeroCarousel />
      <TrustStrip />

      <section>
        <SectionHeading title="À découvrir" href="/rayons" />
        <DealsRow products={discover} />
      </section>

      <section>
        <SectionHeading title="Sélection de la semaine" href="/rayons" />
        <ProductGrid products={selection} />
      </section>

      <section>
        <SectionHeading title="Tout le marché" />
        <HomeTabs products={PRODUCTS} />
      </section>
    </div>
  );
}
