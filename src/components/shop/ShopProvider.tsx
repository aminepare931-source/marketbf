"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { DEFAULT_CITY } from "@/lib/brand";

type Cart = Record<number, number>;

type ShopStore = {
  cart: Cart;
  favorites: number[];
  city: string;
};

type ShopContextValue = {
  hydrated: boolean;
  cart: Cart;
  cartCount: number;
  favorites: number[];
  city: string;
  setCity: (city: string) => void;
  addToCart: (id: number, qty?: number) => void;
  setQty: (id: number, qty: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
  isFavorite: (id: number) => boolean;
  toggleFavorite: (id: number) => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toast: (message: string) => void;
  toastMessage: string | null;
};

const ShopContext = createContext<ShopContextValue | null>(null);

const KEYS = {
  cart: "mbf-next-cart",
  favorites: "mbf-next-favorites",
  city: "mbf-next-city",
} as const;

const KEY_LIST: readonly string[] = Object.values(KEYS);

const DEFAULT_STORE: ShopStore = {
  cart: {},
  favorites: [],
  city: DEFAULT_CITY,
};

function readCart(): Cart {
  try {
    const raw = JSON.parse(localStorage.getItem(KEYS.cart) ?? "{}");
    if (!raw || typeof raw !== "object") return {};
    return Object.fromEntries(
      Object.entries(raw)
        .map(([id, qty]) => [Number(id), Number(qty)] as const)
        .filter(
          ([id, qty]) =>
            Number.isFinite(id) && Number.isFinite(qty) && qty > 0,
        ),
    );
  } catch {
    return {};
  }
}

function readFavorites(): number[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEYS.favorites) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.map(Number).filter((id) => Number.isFinite(id));
  } catch {
    return [];
  }
}

function readCity(): string {
  try {
    return localStorage.getItem(KEYS.city) || DEFAULT_CITY;
  } catch {
    return DEFAULT_CITY;
  }
}

/*
  Petit store externe branché sur localStorage.
  useSyncExternalStore sert le snapshot serveur (panier vide) pendant le rendu
  serveur et l'hydratation, puis le snapshot réel une fois monté côté client :
  pas de décalage d'hydratation ni de setState dans un effet.
*/
let snapshot: ShopStore | null = null;
const listeners = new Set<() => void>();

function getSnapshot(): ShopStore {
  if (!snapshot) {
    snapshot = {
      cart: readCart(),
      favorites: readFavorites(),
      city: readCity(),
    };
  }
  return snapshot;
}

function getServerSnapshot(): ShopStore {
  return DEFAULT_STORE;
}

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Applique une modification et l'écrit dans localStorage. */
function commit(patch: Partial<ShopStore>) {
  const current = getSnapshot();
  const next: ShopStore = { ...current, ...patch };
  snapshot = next;
  try {
    if (patch.cart) {
      localStorage.setItem(KEYS.cart, JSON.stringify(next.cart));
    }
    if (patch.favorites) {
      localStorage.setItem(KEYS.favorites, JSON.stringify(next.favorites));
    }
    if (patch.city !== undefined) {
      localStorage.setItem(KEYS.city, next.city);
    }
  } catch {
    // Stockage indisponible (navigation privée, quota) : l'état reste en mémoire.
  }
  emit();
}

function addToCart(id: number, qty = 1) {
  const { cart } = getSnapshot();
  commit({ cart: { ...cart, [id]: (cart[id] ?? 0) + qty } });
}

function setQty(id: number, qty: number) {
  const { cart } = getSnapshot();
  const next = { ...cart };
  if (qty <= 0) delete next[id];
  else next[id] = qty;
  commit({ cart: next });
}

function removeFromCart(id: number) {
  const { cart } = getSnapshot();
  const next = { ...cart };
  delete next[id];
  commit({ cart: next });
}

function clearCart() {
  commit({ cart: {} });
}

function toggleFavorite(id: number) {
  const { favorites } = getSnapshot();
  commit({
    favorites: favorites.includes(id)
      ? favorites.filter((entry) => entry !== id)
      : [...favorites, id],
  });
}

function setCity(city: string) {
  commit({ city });
}

// Un changement fait dans un autre onglet est repris ici.
if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== null && !KEY_LIST.includes(event.key)) return;
    snapshot = null;
    emit();
  });
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const store = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const toast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMessage(null), 2600);
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const value = useMemo<ShopContextValue>(() => {
    const cartCount = Object.values(store.cart).reduce(
      (sum, qty) => sum + qty,
      0,
    );
    return {
      hydrated,
      cart: store.cart,
      cartCount,
      favorites: store.favorites,
      city: store.city,
      setCity,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      isFavorite: (id) => store.favorites.includes(id),
      toggleFavorite,
      cartOpen,
      openCart,
      closeCart,
      toast,
      toastMessage,
    };
  }, [cartOpen, closeCart, hydrated, openCart, store, toast, toastMessage]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error("useShop doit être utilisé dans <ShopProvider>");
  }
  return context;
}
