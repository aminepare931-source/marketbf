export type Category = {
  id: string;
  name: string;
  shortName?: string;
  image: string;
};

export type Product = {
  id: number;
  name: string;
  categoryId: string;
  price: number;
  vendor: string;
  city: string;
  rating: number;
  image: string;
  condition?: "Neuf" | "Occasion";
  wholesale?: boolean;
  minQty?: number;
  storage?: string[];
  colors?: string[];
};
