import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { productHref } from "@/lib/data/products";
import type { Product } from "@/lib/types";

export function DealsRow({ products }: { products: Product[] }) {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
      {products.map((product) => (
        <Link
          key={product.id}
          href={productHref(product)}
          className="w-[136px] shrink-0 overflow-hidden rounded-sm border border-line bg-surface transition-colors hover:border-brand-line sm:w-[152px]"
        >
          <span className="relative block aspect-square bg-photo">
            <Image
              src={product.image}
              alt=""
              fill
              sizes="152px"
              className="object-cover"
            />
          </span>
          <span className="block p-2">
            <span className="tnum block text-base font-extrabold leading-none text-price">
              {formatPrice(product.price)}
            </span>
            <span className="mt-1 line-clamp-2 block text-xs leading-snug text-ink-soft">
              {product.name}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
