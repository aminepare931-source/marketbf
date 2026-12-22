import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { CATEGORIES } from "@/lib/data/categories";
import { categoryCounts } from "@/lib/data/products";

export const metadata: Metadata = {
  title: "Tous les rayons",
  description:
    "Parcourez les rayons de marketBF : téléphones, mode, maison, agro, services et bien plus, au Burkina Faso.",
};

export default function RayonsPage() {
  const counts = categoryCounts();

  return (
    <div className="mt-3">
      <header className="mb-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-price">
          Le marché
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Tous les rayons
        </h1>
        <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-muted">
          Choisissez un rayon pour découvrir ses annonces. Les rayons sans
          annonce sont prêts : les produits y arriveront au fil des
          publications.
        </p>
      </header>

      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((category) => {
          const count = counts.get(category.id) ?? 0;
          return (
            <li key={category.id}>
              <Link
                href={`/rayon/${category.id}`}
                className="group flex h-full items-center gap-2.5 rounded-md border border-line bg-surface p-2.5 transition-[border-color,box-shadow] hover:border-brand-line hover:shadow-card"
              >
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm bg-photo">
                  <Image
                    src={category.image}
                    alt=""
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-bold leading-tight text-ink">
                    {category.name}
                  </span>
                  <span className="tnum mt-1 flex items-center gap-1 text-xs text-muted">
                    {count > 0 ? (
                      <>
                        {count} annonce{count > 1 ? "s" : ""}
                        <Icon
                          name="chevr"
                          size={12}
                          className="text-brand-strong opacity-0 transition-opacity group-hover:opacity-100"
                        />
                      </>
                    ) : (
                      "Aucune annonce"
                    )}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
