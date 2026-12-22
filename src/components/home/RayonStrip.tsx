import Image from "next/image";
import Link from "next/link";
import { HOME_CATEGORIES } from "@/lib/data/categories";

export function RayonStrip() {
  return (
    <div className="no-scrollbar grid grid-flow-col grid-rows-2 gap-x-1 gap-y-3 overflow-x-auto rounded-md border border-line bg-surface p-3 md:flex md:gap-1.5">
      {HOME_CATEGORIES.map((category) => (
        <Link
          key={category.id}
          href={`/rayon/${category.id}`}
          className="flex w-[80px] shrink-0 flex-col items-center gap-1 text-center md:w-[92px]"
        >
          <span className="relative h-14 w-14 overflow-hidden rounded-full border border-line bg-photo md:h-16 md:w-16 md:rounded-md">
            <Image
              src={category.image}
              alt=""
              fill
              sizes="64px"
              className="object-cover"
            />
          </span>
          <span className="line-clamp-2 text-[11px] font-medium leading-tight text-ink-soft md:text-xs">
            {category.shortName ?? category.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
