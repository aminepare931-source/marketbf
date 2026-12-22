"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProductGrid } from "@/components/product/ProductGrid";
import { cn } from "@/lib/cn";
import type { Product } from "@/lib/types";

type Filter = "tout" | "nouveautes" | "grossistes" | "occasion";
type Sort = "recent" | "prix-asc" | "prix-desc";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "tout", label: "Tout" },
  { id: "nouveautes", label: "Nouveautés" },
  { id: "grossistes", label: "Grossistes" },
  { id: "occasion", label: "Occasion" },
];

export function RayonProducts({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<Filter>("tout");
  const [sort, setSort] = useState<Sort>("recent");

  const visible = useMemo(() => {
    let list = [...products];

    if (filter === "nouveautes") {
      list = list.filter((product) => (product.condition ?? "Neuf") === "Neuf");
    } else if (filter === "grossistes") {
      list = list.filter((product) => product.wholesale);
    } else if (filter === "occasion") {
      list = list.filter((product) => product.condition === "Occasion");
    }

    if (sort === "prix-asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "prix-desc") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.id - a.id);

    return list;
  }, [filter, products, sort]);

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <div className="no-scrollbar flex gap-2 overflow-x-auto">
          {FILTERS.map((entry) => {
            const active = filter === entry.id;
            return (
              <button
                key={entry.id}
                type="button"
                onClick={() => setFilter(entry.id)}
                aria-pressed={active}
                className={cn(
                  "h-11 shrink-0 rounded-sm border px-4 text-sm font-semibold transition-colors",
                  active
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-surface text-ink-soft hover:border-brand-line hover:text-ink",
                )}
              >
                {entry.label}
              </button>
            );
          })}
        </div>

        <label className="ml-auto flex items-center gap-2 text-xs font-semibold text-muted">
          Trier
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as Sort)}
            className="h-11 rounded-sm border border-line bg-surface px-2 text-sm font-medium text-ink"
          >
            <option value="recent">Les plus récentes</option>
            <option value="prix-asc">Prix croissant</option>
            <option value="prix-desc">Prix décroissant</option>
          </select>
        </label>
      </div>

      {visible.length > 0 ? (
        <ProductGrid products={visible} />
      ) : (
        <EmptyState
          title="Aucune annonce dans cette sélection"
          text="Essayez un autre onglet pour voir les autres produits de ce rayon."
          action={
            <button
              type="button"
              onClick={() => setFilter("tout")}
              className="h-11 rounded-sm border-2 border-brand-strong px-4 text-sm font-bold text-brand-strong hover:bg-brand-soft"
            >
              Voir tout le rayon
            </button>
          }
        />
      )}
    </div>
  );
}
