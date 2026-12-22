"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useShop } from "@/components/shop/ShopProvider";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import { priceForQty } from "@/lib/data/products";
import { WHATSAPP_READY, whatsappLink } from "@/lib/brand";
import type { Product } from "@/lib/types";

export function ProductPurchase({ product }: { product: Product }) {
  const { addToCart, toast } = useShop();
  const [qty, setQty] = useState(1);
  const [colorIndex, setColorIndex] = useState(0);
  const [storageIndex, setStorageIndex] = useState(0);

  const unitPrice = priceForQty(product, qty);
  const total = unitPrice * qty;
  const wholesale = Boolean(product.wholesale);

  const options = [
    product.colors ? `coloris ${colorIndex + 1}` : "",
    product.storage?.[storageIndex] ?? "",
  ]
    .filter(Boolean)
    .join(", ");

  const message = `Bonjour, je souhaite commander : ${qty} × ${product.name}${
    options ? ` (${options})` : ""
  } — ${formatPrice(total)} — via marketBF`;

  return (
    <div className="grid grid-cols-1 gap-4">
      {product.colors && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink">Coloris</legend>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((color, index) => (
              <button
                key={color}
                type="button"
                onClick={() => setColorIndex(index)}
                aria-pressed={colorIndex === index}
                aria-label={`Coloris ${index + 1}`}
                className={cn(
                  "h-11 w-11 rounded-full border-4 border-surface transition-shadow",
                  colorIndex === index
                    ? "shadow-[0_0_0_2px_var(--color-brand-strong)]"
                    : "shadow-[0_0_0_1px_var(--color-line)] hover:shadow-[0_0_0_2px_var(--color-line-strong)]",
                )}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </fieldset>
      )}

      {product.storage && (
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink">
            Stockage
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.storage.map((option, index) => (
              <button
                key={option}
                type="button"
                onClick={() => setStorageIndex(index)}
                aria-pressed={storageIndex === index}
                className={cn(
                  "h-11 rounded-sm border px-4 text-sm font-semibold transition-colors",
                  storageIndex === index
                    ? "border-brand-strong bg-brand-soft text-price"
                    : "border-line bg-surface text-ink-soft hover:border-brand-line",
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p id="qty-label" className="mb-2 text-sm font-semibold text-ink">
            Quantité
          </p>
          <div
            aria-labelledby="qty-label"
            role="group"
            className="inline-flex items-center rounded-full border border-line bg-surface"
          >
            <button
              type="button"
              onClick={() => setQty((current) => Math.max(1, current - 1))}
              aria-label="Diminuer la quantité"
              className="grid h-11 w-11 place-items-center text-xl text-ink hover:text-price"
            >
              −
            </button>
            <span className="tnum w-9 text-center text-base font-bold">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((current) => current + 1)}
              aria-label="Augmenter la quantité"
              className="grid h-11 w-11 place-items-center text-xl text-ink hover:text-price"
            >
              +
            </button>
          </div>
        </div>

        <div className="text-right">
          <p className="text-xs text-muted">
            {wholesale && qty >= 10 ? (
              <>
                Prix unitaire dégressif :{" "}
                <b className="tnum text-ink-soft">{formatPrice(unitPrice)}</b>
              </>
            ) : (
              "Total"
            )}
          </p>
          <p className="tnum text-2xl font-extrabold text-price">
            {formatPrice(total)}
          </p>
        </div>
      </div>

      <div className="grid gap-2">
        <Button
          size="lg"
          onClick={() => {
            addToCart(product.id, qty);
            toast("Ajouté au panier");
          }}
        >
          <Icon name="cart" size={18} />
          Ajouter au panier
        </Button>
        {WHATSAPP_READY ? (
          <ButtonLink
            href={whatsappLink(message)}
            external
            variant="whatsapp"
            size="lg"
          >
            <Icon name="msg" size={18} />
            Commander sur WhatsApp
          </ButtonLink>
        ) : (
          <Button variant="whatsapp" size="lg" disabled>
            <Icon name="msg" size={18} />
            WhatsApp bientôt disponible
          </Button>
        )}
      </div>

      {!WHATSAPP_READY && (
        <p className="text-xs text-muted">
          Le numéro de commande n&apos;est pas encore configuré.
        </p>
      )}

      <p className="flex items-center gap-1.5 text-xs text-muted">
        <Icon name="shield" size={14} className="text-success" />
        Paiement à convenir avec le vendeur, par Mobile Money ou à la livraison.
      </p>
    </div>
  );
}
