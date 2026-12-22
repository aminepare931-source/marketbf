import { DealsRow } from "@/components/home/DealsRow";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HomeTabs } from "@/components/home/HomeTabs";
import { RayonStrip } from "@/components/home/RayonStrip";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ProductGrid } from "@/components/product/ProductGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRODUCTS } from "@/lib/data/products";

export default function HomePage() {
  // Les 10 annonces existantes, classées par note : pas de score inventé.
  const byRating = [...PRODUCTS].sort(
    (a, b) => b.rating - a.rating || b.id - a.id,
  );
  const deals = byRating.slice(0, 8);
  const trending = byRating.slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-3">
      <RayonStrip />
      <HeroCarousel />
      <TrustStrip />

      <section>
        <SectionHeading title="Offres du jour" href="/rayons" />
        <DealsRow products={deals} />
      </section>

      <section>
        <SectionHeading title="Tendances de la semaine" href="/rayons" />
        <ProductGrid products={trending} />
      </section>

      <section>
        <SectionHeading title="Tout le marché" />
        <HomeTabs products={PRODUCTS} />
      </section>
    </div>
  );
}
