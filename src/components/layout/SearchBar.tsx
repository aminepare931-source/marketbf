"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  return (
    <form
      role="search"
      onSubmit={(event) => {
        event.preventDefault();
        const value = query.trim();
        router.push(value ? `/recherche?q=${encodeURIComponent(value)}` : "/rayons");
      }}
      className="sticky top-14 z-30 -mx-1 bg-canvas px-1 py-2 md:top-16"
    >
      <div className="flex h-11 items-center overflow-hidden rounded-sm border-2 border-brand-strong bg-surface md:h-12">
        <label htmlFor="search-input" className="sr-only">
          Rechercher un produit
        </label>
        <span className="pl-3 text-muted" aria-hidden="true">
          <Icon name="search" size={18} />
        </span>
        <input
          id="search-input"
          type="search"
          name="q"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Que recherchez-vous aujourd'hui ?"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-2 text-base text-ink outline-none placeholder:text-muted md:text-sm"
        />
        <button
          type="submit"
          className="flex h-full items-center gap-2 bg-brand-strong px-4 text-sm font-bold text-white hover:bg-brand-hover md:px-6"
        >
          <Icon name="search" size={18} className="md:hidden" />
          <span className="hidden md:inline">Rechercher</span>
        </button>
      </div>
    </form>
  );
}
