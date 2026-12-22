import type { Category } from "@/lib/types";

/** Les 36 rayons du marché, dans l'ordre d'affichage historique. */
export const CATEGORIES: Category[] = [
  { id: "telephones", name: "Téléphones", shortName: "Téléphone" },
  { id: "accessoires-tel", name: "Accessoires téléphone", shortName: "Accessoires" },
  { id: "ordinateurs", name: "Ordinateurs" },
  { id: "tv-audio", name: "TV et audio" },
  { id: "gadgets", name: "Gadgets" },
  { id: "jeux-video", name: "Jeux vidéo" },
  { id: "solaire-energie", name: "Solaire et énergie" },
  { id: "mode-femme", name: "Mode femme", shortName: "Mode" },
  { id: "mode-homme", name: "Mode homme" },
  { id: "mode-enfant", name: "Mode enfant" },
  { id: "chaussures", name: "Chaussures" },
  { id: "sacs-bijoux", name: "Sacs et bijoux" },
  { id: "tissus-pagnes", name: "Tissus et pagnes", shortName: "Tissu pagne" },
  { id: "beaute-soins", name: "Beauté et soins", shortName: "Beauté" },
  { id: "coiffure", name: "Coiffure" },
  { id: "meubles", name: "Meubles", shortName: "Maison" },
  { id: "electromenager", name: "Électroménager" },
  { id: "cuisine", name: "Cuisine" },
  { id: "deco-linge", name: "Déco et linge" },
  { id: "bricolage-outils", name: "Bricolage et outils" },
  { id: "agro-cereales", name: "Agro et céréales", shortName: "Agro" },
  { id: "fruits-legumes", name: "Fruits et légumes" },
  { id: "boissons-epicerie", name: "Boissons et épicerie" },
  { id: "elevage", name: "Élevage" },
  { id: "agri-materiel", name: "Matériel agricole" },
  { id: "motos", name: "Motos et vélos" },
  { id: "voitures", name: "Voitures" },
  { id: "immobilier", name: "Immobilier" },
  { id: "services", name: "Services" },
  { id: "emploi-formation", name: "Emploi et formation" },
  { id: "sante-bien-etre", name: "Santé et bien-être" },
  { id: "sport-loisirs", name: "Sport et loisirs" },
  { id: "livres-papeterie", name: "Livres et papeterie" },
  { id: "bebes-puericulture", name: "Bébés et puériculture" },
  { id: "art-artisanat", name: "Art et artisanat" },
  { id: "evenements-fetes", name: "Événements et fêtes" },
].map((category) => ({
  ...category,
  image: `/assets/rayons/rayon-${category.id}.webp`,
}));

/** Rayons mis en avant sur l'accueil, dans cet ordre. */
export const HOME_CATEGORY_IDS = [
  "telephones",
  "mode-femme",
  "tissus-pagnes",
  "meubles",
  "beaute-soins",
  "agro-cereales",
  "services",
] as const;

export const HOME_CATEGORIES: Category[] = [
  ...HOME_CATEGORY_IDS.map(
    (id) => CATEGORIES.find((category) => category.id === id)!,
  ),
  ...CATEGORIES.filter(
    (category) =>
      !(HOME_CATEGORY_IDS as readonly string[]).includes(category.id),
  ),
];

export function getCategory(id: string) {
  return CATEGORIES.find((category) => category.id === id);
}
