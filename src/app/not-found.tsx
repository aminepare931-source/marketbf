import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <div className="mt-3 grid justify-items-center gap-3 rounded-md border border-line bg-surface px-5 py-14 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-brand-soft text-price">
        <Icon name="search" size={30} />
      </span>
      <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-price">
        Erreur 404
      </p>
      <h1 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
        Cette page n&apos;existe pas
      </h1>
      <p className="max-w-[46ch] text-sm leading-relaxed text-muted">
        Le lien est peut-être ancien, ou la page a été déplacée. Revenez à
        l&apos;accueil ou parcourez les rayons pour trouver votre produit.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-2">
        <ButtonLink href="/" size="md">
          Retour à l&apos;accueil
        </ButtonLink>
        <ButtonLink href="/rayons" variant="secondary" size="md">
          Voir les rayons
        </ButtonLink>
      </div>
    </div>
  );
}
