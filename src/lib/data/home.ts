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
    kicker: "Le talent est d'ici",
    title: "Le meilleur du marché,",
    accent: "tout près de vous.",
    text: "Des pépites locales, des vendeurs passionnés. Découvrez un marché qui vous ressemble.",
  },
  {
    image: "/assets/hero/hero-2.webp",
    kicker: "Un seul endroit",
    title: "Des milliers de produits,",
    accent: "un seul marché.",
    text: "Téléphones, mode, maison, agro, services : trouvez ce qu'il vous faut auprès de vendeurs vérifiés.",
  },
  {
    image: "/assets/hero/hero-3.webp",
    kicker: "Commandez simplement",
    title: "Livré jusqu'à",
    accent: "votre porte.",
    text: "Paiement à convenir avec le vendeur, par Mobile Money ou à la livraison.",
  },
];

export const TRUST_ITEMS = [
  {
    icon: "shield" as const,
    title: "Vendeurs vérifiés",
    text: "Boutiques contrôlées",
  },
  {
    icon: "truck" as const,
    title: "Livraison près de chez vous",
    text: "Dans votre ville",
  },
  {
    icon: "card" as const,
    title: "Paiement à la livraison",
    text: "Ou Mobile Money",
  },
  {
    icon: "msg" as const,
    title: "Commande WhatsApp",
    text: "Discutez avec le vendeur",
  },
];
