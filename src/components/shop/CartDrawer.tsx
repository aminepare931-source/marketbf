"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { useShop } from "@/components/shop/ShopProvider";
import { formatPrice } from "@/lib/format";
import { PRODUCTS, priceForQty } from "@/lib/data/products";
import { WHATSAPP_READY, whatsappLink } from "@/lib/brand";

type Line = {
  id: number;
  name: string;
  image: string;
  qty: number;
  unitPrice: number;
  total: number;
};

export function CartDrawer() {
  const { cart, cartOpen, closeCart, setQty, removeFromCart } = useShop();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (cartOpen && !dialog.open) dialog.showModal();
    else if (!cartOpen && dialog.open) dialog.close();
  }, [cartOpen]);

  const lines: Line[] = Object.entries(cart).flatMap(([key, qty]) => {
    const product = PRODUCTS.find((entry) => entry.id === Number(key));
    if (!product) return [];
    const unitPrice = priceForQty(product, qty);
    return [
      {
        id: product.id,
        name: product.name,
        image: product.image,
        qty,
        unitPrice,
        total: unitPrice * qty,
      },
    ];
  });

  const total = lines.reduce((sum, line) => sum + line.total, 0);

  const message =
    "Bonjour, je souhaite commander :\n" +
    lines.map((line) => `• ${line.qty} × ${line.name}`).join("\n") +
    `\nTotal : ${formatPrice(total)} — via marketBF`;

  return (
    <dialog
      ref={dialogRef}
      onClose={closeCart}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeCart();
      }}
      aria-label="Mon panier"
      className="fixed inset-y-0 left-auto right-0 m-0 h-dvh max-h-none w-full max-w-[400px] bg-surface p-0 text-ink shadow-modal backdrop:bg-ink/60 open:flex open:flex-col"
    >
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
        <h2 className="flex items-center gap-2 text-base font-extrabold">
          Mon panier
          {lines.length > 0 && (
            <span className="tnum rounded-full bg-brand-soft px-2 py-0.5 text-xs font-bold text-price">
              {lines.reduce((sum, line) => sum + line.qty, 0)}
            </span>
          )}
        </h2>
        <button
          type="button"
          onClick={closeCart}
          aria-label="Fermer le panier"
          className="grid h-11 w-11 place-items-center rounded-full text-ink hover:bg-canvas"
        >
          <Icon name="x" size={20} />
        </button>
      </header>

      {lines.length === 0 ? (
        <div className="flex-1 overflow-y-auto p-4">
          <EmptyState
            title="Votre panier est vide"
            text="Ajoutez des produits pour les commander auprès des vendeurs."
            action={
              <ButtonLink
                href="/rayons"
                variant="secondary"
                size="md"
                onClick={closeCart}
              >
                Explorer le marché
              </ButtonLink>
            }
          />
        </div>
      ) : (
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-4">
            {lines.map((line) => (
              <li key={line.id} className="grid grid-cols-[64px_1fr_auto] gap-3 py-3">
                <Link
                  href={`/produit/${line.id}`}
                  onClick={closeCart}
                  className="relative h-16 w-16 overflow-hidden rounded-sm bg-brand-soft/60"
                >
                  <Image
                    src={line.image}
                    alt=""
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0">
                  <Link
                    href={`/produit/${line.id}`}
                    onClick={closeCart}
                    className="line-clamp-2 text-sm font-semibold hover:underline"
                  >
                    {line.name}
                  </Link>
                  <p className="tnum text-sm font-bold text-price">
                    {formatPrice(line.total)}
                  </p>
                  <div className="mt-1 inline-flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty - 1)}
                      aria-label={`Diminuer la quantité de ${line.name}`}
                      className="grid h-11 w-11 place-items-center text-lg text-ink hover:text-price"
                    >
                      −
                    </button>
                    <span className="tnum w-6 text-center text-sm font-bold">
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(line.id, line.qty + 1)}
                      aria-label={`Augmenter la quantité de ${line.name}`}
                      className="grid h-11 w-11 place-items-center text-lg text-ink hover:text-price"
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => removeFromCart(line.id)}
                  aria-label={`Retirer ${line.name} du panier`}
                  className="grid h-11 w-11 place-items-center self-start rounded-full text-muted hover:bg-canvas hover:text-danger"
                >
                  <Icon name="trash" size={18} />
                </button>
              </li>
            ))}
          </ul>

          <footer className="grid gap-2 border-t border-line px-4 py-3">
            <div className="flex items-center justify-between text-base font-extrabold">
              <span>Total</span>
              <span className="tnum text-price">{formatPrice(total)}</span>
            </div>
            {WHATSAPP_READY ? (
              <ButtonLink
                href={whatsappLink(message)}
                external
                variant="whatsapp"
                size="lg"
                className="w-full"
              >
                <Icon name="msg" size={18} />
                Commander sur WhatsApp
              </ButtonLink>
            ) : (
              <Button
                variant="whatsapp"
                size="lg"
                className="w-full"
                disabled
              >
                <Icon name="msg" size={18} />
                WhatsApp bientôt disponible
              </Button>
            )}
            <p className="text-center text-xs text-muted">
              {WHATSAPP_READY
                ? "Paiement à convenir avec le vendeur."
                : "Le numéro de commande n'est pas encore configuré."}
            </p>
          </footer>
        </>
      )}
    </dialog>
  );
}
