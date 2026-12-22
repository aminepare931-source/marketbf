import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RayonProducts } from "@/components/product/RayonProducts";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIES, getCategory } from "@/lib/data/categories";
import { productsByCategory } from "@/lib/data/products";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ id: category.id }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const category = getCategory(id);
  if (!category) return { title: "Rayon introuvable" };

  return {
    title: category.name,
    description: `Annonces du rayon ${category.name} sur marketBF, le marché en ligne du Burkina Faso.`,
  };
}

export default async function RayonPage({ params }: Params) {
  const { id } = await params;
  const category = getCategory(id);
  if (!category) notFound();

  const products = productsByCategory(category.id);
  const populated = CATEGORIES.filter(
    (entry) =>
      entry.id !== category.id && productsByCategory(entry.id).length > 0,
  );

  return (
    <div className="grid grid-cols-1 gap-4">
      <nav aria-label="Fil d'Ariane" className="pt-2 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-ink hover:underline">
              Accueil
            </Link>
            <Icon name="chevr" size={12} />
          </li>
          <li className="flex items-center gap-1.5">
            <Link href="/rayons" className="hover:text-ink hover:underline">
              Rayons
            </Link>
            <Icon name="chevr" size={12} />
          </li>
          <li aria-current="page" className="font-semibold text-ink-soft">
            {category.name}
          </li>
        </ol>
      </nav>

      <header className="flex items-center justify-between gap-4 rounded-md bg-ink px-4 py-5 text-white sm:px-7 sm:py-6">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.08em] text-brand">
            <Icon name="grid" size={13} />
            Rayon
          </p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {category.name}
          </h1>
          <p className="tnum mt-1.5 text-sm text-white/80">
            {products.length > 0
              ? `${products.length} annonce${products.length > 1 ? "s" : ""} dans ce rayon`
              : "Aucune annonce dans ce rayon pour l'instant"}
          </p>
        </div>
        <span className="relative hidden h-24 w-24 shrink-0 overflow-hidden rounded-md border-2 border-white/15 bg-photo sm:block">
          <Image
            src={category.image}
            alt=""
            fill
            priority
            sizes="96px"
            className="object-cover"
          />
        </span>
      </header>

      {products.length > 0 ? (
        <RayonProducts products={products} />
      ) : (
        <EmptyState
          title="Ce rayon n'a pas encore d'annonce"
          text="Les vendeurs n'ont pas encore publié ici. En attendant, explorez les rayons qui ont déjà des produits."
          action={
            <ButtonLink href="/rayons" size="md">
              Voir tous les rayons
            </ButtonLink>
          }
        />
      )}

      {populated.length > 0 && (
        <section aria-labelledby="other-rayons" className="pt-1">
          <h2
            id="other-rayons"
            className="text-sm font-extrabold text-ink"
          >
            Rayons avec des annonces
          </h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {populated.map((entry) => (
              <li key={entry.id}>
                <Link
                  href={`/rayon/${entry.id}`}
                  className="inline-flex h-11 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink-soft hover:border-brand-line hover:text-ink"
                >
                  {entry.name}
                  <span className="tnum text-xs text-muted">
                    {productsByCategory(entry.id).length}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
