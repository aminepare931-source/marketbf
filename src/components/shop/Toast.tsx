"use client";

import { useShop } from "@/components/shop/ShopProvider";
import { cn } from "@/lib/cn";

export function Toast() {
  const { toastMessage } = useShop();

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "pointer-events-none fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-opacity duration-200 md:bottom-8",
        toastMessage ? "opacity-100" : "opacity-0",
      )}
    >
      {toastMessage ?? ""}
    </div>
  );
}
