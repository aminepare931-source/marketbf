import Image from "next/image";
import Link from "next/link";
import { FavoriteButton } from "@/components/shop/FavoriteButton";
import { Icon } from "@/components/ui/Icon";
import { Rating } from "@/components/ui/Rating";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { productCondition, productHref } from "@/lib/data/products";
import type { Product } from "@/lib/types";

type ProductCardProps = {
  product: Product;
  priority?: boolean;
};

export function ProductCard({ product, priority }: ProductCardProps) {
  const condition = productCondition(product);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-sm border border-line bg-surface transition-[border-color,box-shadow] hover:border-brand-line hover:shadow-lift">
      <div className="relative aspect-square overflow-hidden bg-photo">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 220px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "absolute left-2 top-2 rounded-sm px-2 py-0.5 text-[11px] font-bold text-white",
            condition === "Occasion" ? "bg-occasion" : "bg-price",
          )}
        >
          {condition}
        </span>
        {product.wholesale && (
          <span className="absolute bottom-2 left-2 rounded-sm bg-wholesale px-2 py-0.5 text-[11px] font-bold text-white">
            Grossiste
          </span>
        )}
        <FavoriteButton
          productId={product.id}
          className="absolute right-2 top-2 z-10"
        />
      </div>

      <div className="flex flex-1 flex-col p-2.5">
        <h3 className="line-clamp-2 min-h-[2.7em] text-sm font-medium leading-snug text-ink">
          <Link
            href={productHref(product)}
            className="after:absolute after:inset-0 after:z-0"
          >
            {product.name}
          </Link>
        </h3>
        <p className="tnum mt-1.5 text-lg font-extrabold leading-none text-price">
          {formatPrice(product.price)}
        </p>
        <p className="mt-2 flex items-center gap-1 text-xs text-muted">
          <Icon name="pin" size={12} />
          {product.city}
        </p>
        <div className="mt-1 flex items-center justify-between gap-1">
          <span className="flex items-center gap-1 text-xs font-medium text-success">
            <Icon name="check" size={13} />
            Vérifié
          </span>
          <Rating value={product.rating} />
        </div>
      </div>
    </article>
  );
}
