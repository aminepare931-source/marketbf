"use client";

import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useShop } from "@/components/shop/ShopProvider";
import { PRODUCTS } from "@/lib/data/products";

function SkeletonGrid() {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="overflow-hidden rounded-sm border border-line bg-surface"
        >
          <div className="aspect-square animate-pulse bg-photo" />
          <div className="grid gap-2 p-3">
            <div className="h-3 w-3/4 animate-pulse rounded bg-photo" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-photo" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function FavoritesList() {
  const { favorites, hydrated } = useShop();

  if (!hydrated) return <SkeletonGrid />;

  const products = PRODUCTS.filter((product) => favorites.includes(product.id));

  if (products.length === 0) {
    return (
      <EmptyState
        title="Aucun favori pour l'instant"
        text="Touchez le cœur d'un produit pour le retrouver ici, sur cet appareil."
        action={
          <ButtonLink href="/rayons" size="md">
            Explorer le marché
          </ButtonLink>
        }
      />
    );
  }

  return <ProductGrid products={products} />;
}
