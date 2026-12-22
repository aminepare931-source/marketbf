import type { Metadata } from "next";
import { FavoritesList } from "@/components/product/FavoritesList";

export const metadata: Metadata = {
  title: "Mes favoris",
  description:
    "Retrouvez les produits que vous avez enregistrés sur marketBF.",
};

export default function FavorisPage() {
  return (
    <div className="mt-3">
      <header className="mb-4">
        <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-price">
          Votre sélection
        </p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Mes favoris
        </h1>
        <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-muted">
          Les produits que vous avez marqués d&apos;un cœur sont enregistrés sur
          cet appareil.
        </p>
      </header>
      <FavoritesList />
    </div>
  );
}
