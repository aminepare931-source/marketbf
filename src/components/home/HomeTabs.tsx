"use client";

import { useMemo, useState } from "react";
import { Icon, type IconName } from "@/components/ui/Icon";
import { ProductGrid } from "@/components/product/ProductGrid";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

type TabId = "offres" | "nouveautes" | "populaires";

const TABS: { id: TabId; label: string; icon: IconName }[] = [
  { id: "offres", label: "Offres", icon: "flame" },
  { id: "nouveautes", label: "Nouveautés", icon: "sparkles" },
  { id: "populaires", label: "Populaires", icon: "star" },
];

export function HomeTabs({ products }: { products: Product[] }) {
  const [tab, setTab] = useState<TabId>("offres");

  const sorted = useMemo(() => {
    if (tab === "nouveautes") {
      return [...products].sort((a, b) => b.id - a.id);
    }
    if (tab === "populaires") {
      return [...products].sort((a, b) => b.rating - a.rating);
    }
    return products;
  }, [products, tab]);

  return (
    <section aria-label="Sélection de produits">
      <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {TABS.map((entry) => {
          const active = entry.id === tab;
          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => setTab(entry.id)}
              aria-pressed={active}
              className={cn(
                "inline-flex h-11 shrink-0 items-center gap-2 rounded-sm border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-surface text-ink-soft hover:border-brand-line hover:text-ink",
              )}
            >
              <Icon name={entry.icon} size={16} />
              {entry.label}
            </button>
          );
        })}
      </div>

      <div className="mt-3">
        <ProductGrid products={sorted} />
      </div>
    </section>
  );
}
