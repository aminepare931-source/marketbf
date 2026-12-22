import { CATEGORIES, getCategory } from "@/lib/data/categories";
import type { Product } from "@/lib/types";

/**
 * Catalogue de démonstration repris à l'identique du site actuel.
 * Aucune donnée inventée : ce sont les 10 annonces existantes.
 */
export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Cafetière expresso inox",
    categoryId: "electromenager",
    price: 85000,
    vendor: "Maison Confort",
    city: "Ouagadougou",
    rating: 4.8,
    image: "/assets/produits/cafetiere.webp",
  },
  {
    id: 2,
    name: "Lunettes de soleil écaille",
    categoryId: "sacs-bijoux",
    price: 12000,
    vendor: "Optique du Faso",
    city: "Bobo-Dioulasso",
    rating: 4.6,
    image: "/assets/produits/lunettes.webp",
    colors: ["#3b2a20", "#0f1b3d"],
  },
  {
    id: 3,
    name: "Drone pliable caméra 4K",
    categoryId: "gadgets",
    price: 340000,
    vendor: "Faso Tech",
    city: "Ouagadougou",
    rating: 4.9,
    image: "/assets/produits/drone.webp",
  },
  {
    id: 4,
    name: "Télévision 43 pouces",
    categoryId: "tv-audio",
    price: 175000,
    vendor: "Faso Tech",
    city: "Ouagadougou",
    rating: 4.7,
    image: "/assets/produits/tv.webp",
  },
  {
    id: 5,
    name: "Console de jeux + manette",
    categoryId: "jeux-video",
    price: 295000,
    vendor: "Game Zone",
    city: "Bobo-Dioulasso",
    rating: 4.8,
    image: "/assets/produits/console.webp",
  },
  {
    id: 6,
    name: "Montre connectée sport",
    categoryId: "gadgets",
    price: 65000,
    vendor: "Faso Tech",
    city: "Ouagadougou",
    rating: 4.5,
    image: "/assets/produits/montre.webp",
    wholesale: true,
    minQty: 5,
    colors: ["#0f1b3d", "#94a3b8", "#f97316"],
  },
  {
    id: 7,
    name: "Appareil photo hybride",
    categoryId: "gadgets",
    price: 420000,
    vendor: "Studio Lumière",
    city: "Ouagadougou",
    rating: 4.9,
    image: "/assets/produits/appareil-photo.webp",
  },
  {
    id: 8,
    name: "Écouteurs sans fil",
    categoryId: "accessoires-tel",
    price: 18000,
    vendor: "Phone Plus",
    city: "Bobo-Dioulasso",
    rating: 4.4,
    image: "/assets/produits/ecouteurs.webp",
    condition: "Occasion",
    colors: ["#e2e8f0", "#0f1b3d"],
  },
  {
    id: 9,
    name: "Enceinte connectée",
    categoryId: "tv-audio",
    price: 45000,
    vendor: "Game Zone",
    city: "Bobo-Dioulasso",
    rating: 4.6,
    image: "/assets/produits/enceinte.webp",
    wholesale: true,
    minQty: 5,
    colors: ["#0f1b3d", "#16a34a"],
  },
  {
    id: 10,
    name: "Smartphone 5G · 128 Go",
    categoryId: "telephones",
    price: 135000,
    vendor: "Faso Tech",
    city: "Ouagadougou",
    rating: 4.8,
    image: "/assets/rayons/rayon-telephones.webp",
    wholesale: true,
    minQty: 5,
    storage: ["128 Go", "256 Go"],
    colors: ["#0f1b3d", "#1f4fe0", "#16a34a"],
  },
];

export function getProduct(id: number | string) {
  return PRODUCTS.find((product) => product.id === Number(id));
}

export function productHref(product: Product) {
  return `/produit/${product.id}`;
}

export function productCondition(product: Product) {
  return product.condition ?? "Neuf";
}

/** Prix dégressif : −10 % dès 10 pièces, −20 % dès 50 pièces. */
export function priceForQty(product: Product, qty: number) {
  if (qty >= 50) return Math.round(product.price * 0.8);
  if (qty >= 10) return Math.round(product.price * 0.9);
  return product.price;
}

export function productTiers(product: Product) {
  return [
    { min: 1, label: "1–9 pièces", price: priceForQty(product, 1) },
    { min: 10, label: "10–49 pièces", price: priceForQty(product, 10) },
    { min: 50, label: "≥ 50 pièces", price: priceForQty(product, 50) },
  ];
}

export function productsByCategory(categoryId: string) {
  return PRODUCTS.filter((product) => product.categoryId === categoryId);
}

export function categoryCounts() {
  const counts = new Map<string, number>();
  for (const category of CATEGORIES) {
    counts.set(category.id, productsByCategory(category.id).length);
  }
  return counts;
}

export function relatedProducts(product: Product, limit = 4) {
  return PRODUCTS.filter(
    (candidate) =>
      candidate.id !== product.id &&
      candidate.categoryId === product.categoryId,
  )
    .concat(PRODUCTS.filter((candidate) => candidate.id !== product.id))
    .filter(
      (candidate, index, list) =>
        list.findIndex((entry) => entry.id === candidate.id) === index,
    )
    .slice(0, limit);
}

/** Minuscules sans accents : « téléphone » et « telephone » se valent. */
function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function searchProducts(query: string) {
  const needle = normalize(query.trim());
  if (!needle) return [];

  return PRODUCTS.filter((product) => {
    const category = getCategory(product.categoryId);
    return normalize(
      [product.name, product.vendor, product.city, category?.name ?? ""].join(
        " ",
      ),
    ).includes(needle);
  });
}

export function matchingCategories(query: string) {
  const needle = normalize(query.trim());
  if (!needle) return [];
  return CATEGORIES.filter((category) =>
    normalize(category.name).includes(needle),
  );
}

export type Shop = {
  name: string;
  city: string;
  products: Product[];
  rating: number;
};

export function shops(): Shop[] {
  const grouped = new Map<string, Product[]>();
  for (const product of PRODUCTS) {
    const list = grouped.get(product.vendor) ?? [];
    list.push(product);
    grouped.set(product.vendor, list);
  }

  return [...grouped.entries()]
    .map(([name, list]) => ({
      name,
      city: list[0].city,
      products: list,
      rating:
        Math.round(
          (list.reduce((sum, product) => sum + product.rating, 0) / list.length) *
            10,
        ) / 10,
    }))
    .sort((a, b) => b.products.length - a.products.length);
}

export function searchByVendor(vendor: string) {
  const needle = normalize(vendor.trim());
  return PRODUCTS.filter((product) => normalize(product.vendor) === needle);
}
