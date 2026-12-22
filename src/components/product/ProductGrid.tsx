import { ProductCard } from "@/components/product/ProductCard";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

type ProductGridProps = {
  products: Product[];
  className?: string;
  priorityFirst?: boolean;
};

export function ProductGrid({
  products,
  className,
  priorityFirst,
}: ProductGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-4",
        className,
      )}
    >
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          priority={priorityFirst && index < 4}
        />
      ))}
    </div>
  );
}
