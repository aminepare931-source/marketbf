export type HeroSlide = {
  image: string;
  kicker: string;
  title: string;
  accent: string;
  text: string;
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/assets/hero/hero-1.webp",
    kicker: "Le marché près de chez vous",
    title: "Des produits locaux,",
    accent: "à portée de main.",
    text: "Parcourez les annonces de Bobo-Dioulasso et Ouagadougou, puis contactez directement le vendeur.",
  },
  {
    image: "/assets/hero/hero-2.webp",
    kicker: "Un seul endroit",
    title: "Téléphones, mode,",
    accent: "maison, agro.",
    text: "Les rayons rassemblent les annonces publiées par les vendeurs de la plateforme.",
  },
  {
    image: "/assets/hero/hero-3.webp",
    kicker: "Commandez simplement",
    title: "Échangez avec",
    accent: "le vendeur.",
    text: "Paiement et livraison à convenir directement avec le vendeur, par Mobile Money ou à la livraison.",
  },
];

export const TRUST_ITEMS = [
  {
    icon: "pin" as const,
    title: "Annonces locales",
    text: "Bobo-Dioulasso et Ouagadougou",
  },
  {
    icon: "msg" as const,
    title: "Contact direct",
    text: "Avec le vendeur",
  },
  {
    icon: "wallet" as const,
    title: "Paiement à convenir",
    text: "Mobile Money ou livraison",
  },
  {
    icon: "card" as const,
    title: "Prix en F CFA",
    text: "Affichés sans conversion",
  },
];
