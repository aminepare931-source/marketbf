"use client";

import { useShop } from "@/components/shop/ShopProvider";
import { cn } from "@/lib/cn";
import { Icon } from "@/components/ui/Icon";

type FavoriteButtonProps = {
  productId: number;
  className?: string;
  size?: number;
};

export function FavoriteButton({
  productId,
  className,
  size = 17,
}: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite, toast } = useShop();
  const active = isFavorite(productId);

  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={active ? "Retirer des favoris" : "Ajouter aux favoris"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        toggleFavorite(productId);
        toast(active ? "Retiré des favoris" : "Ajouté aux favoris");
      }}
      className={cn(
        "grid h-11 w-11 place-items-center rounded-full bg-surface/95 shadow-card transition-colors hover:bg-surface",
        active ? "text-danger" : "text-ink",
        className,
      )}
    >
      <Icon name="heart" size={size} filled={active} />
    </button>
  );
}
