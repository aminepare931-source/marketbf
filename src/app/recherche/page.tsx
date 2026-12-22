import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { matchingCategories, searchProducts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Recherche",
  description: "Recherchez un produit, une boutique ou une ville sur marketBF.",
};

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

const SUGGESTIONS = [
  { label: "Téléphone", href: "/rayon/telephones" },
  { label: "Maison", href: "/rayon/meubles" },
  { label: "Mode", href: "/rayon/mode-femme" },
  { label: "Agro", href: "/rayon/agro-cereales" },
];

export default async function SearchPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : (q ?? "")).trim();

  const results = query ? searchProducts(query) : [];
  const categories = query ? matchingCategories(query) : [];

  return (
    <div className="mt-3 grid grid-cols-1 gap-4">
      <header>
        <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-price">
          Recherche
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {query ? (
            <>
              Résultats pour <span className="text-price">« {query} »</span>
            </>
          ) : (
            "Que recherchez-vous ?"
          )}
        </h1>
        {query ? (
          <p className="tnum mt-1.5 text-sm text-muted">
            {results.length > 0
              ? `${results.length} produit${results.length > 1 ? "s" : ""} trouvé${results.length > 1 ? "s" : ""}`
              : "Aucun produit ne correspond à cette recherche"}
            {categories.length > 0 &&
              ` · ${categories.length} rayon${categories.length > 1 ? "s" : ""} correspondant${categories.length > 1 ? "s" : ""}`}
          </p>
        ) : (
          <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted">
            Tapez un nom de produit, une boutique ou une ville dans la barre de
            recherche ci-dessus. Vous pouvez aussi partir d&apos;un rayon.
          </p>
        )}
      </header>

      {categories.length > 0 && (
        <section aria-label="Rayons correspondants">
          <ul className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  href={`/rayon/${category.id}`}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-brand-line bg-brand-soft px-4 text-sm font-bold text-price hover:bg-brand-line"
                >
                  <Icon name="grid" size={14} />
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {query ? (
        results.length > 0 ? (
          <ProductGrid products={results} priorityFirst />
        ) : (
          <EmptyState
            title={`Aucun résultat pour « ${query} »`}
            text="Vérifiez l'orthographe ou essayez un mot plus simple, comme « téléphone », « Faso Tech » ou « Bobo »."
            action={
              <ButtonLink href="/rayons" size="md">
                Parcourir les rayons
              </ButtonLink>
            }
          />
        )
      ) : (
        <section aria-labelledby="suggestions-title">
          <h2 id="suggestions-title" className="text-sm font-extrabold text-ink">
            Rayons à parcourir
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {SUGGESTIONS.map((entry) => (
              <li key={entry.href}>
                <Link
                  href={entry.href}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink-soft hover:border-brand-line hover:text-ink"
                >
                  {entry.label}
                  <Icon name="chevr" size={14} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
