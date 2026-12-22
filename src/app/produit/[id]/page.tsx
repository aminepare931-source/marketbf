import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product/ProductGrid";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { FavoriteButton } from "@/components/shop/FavoriteButton";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Rating } from "@/components/ui/Rating";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/cn";
import { getCategory } from "@/lib/data/categories";
import {
  PRODUCTS,
  getProduct,
  productCondition,
  productTiers,
  relatedProducts,
  searchByVendor,
} from "@/lib/data/products";
import { formatPrice } from "@/lib/format";

type Params = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: String(product.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Produit introuvable" };

  const category = getCategory(product.categoryId);
  const description = `${product.name} à ${formatPrice(product.price)} — vendu par ${product.vendor} à ${product.city}${
    category ? `, rayon ${category.name}` : ""
  }. Commandez sur ${BRAND}.`;

  return {
    title: product.name,
    description,
    openGraph: {
      title: `${product.name} · ${BRAND}`,
      description,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const category = getCategory(product.categoryId);
  const condition = productCondition(product);
  const tiers = productTiers(product);
  const vendorProducts = searchByVendor(product.vendor);
  const vendorRating =
    Math.round(
      (vendorProducts.reduce((sum, entry) => sum + entry.rating, 0) /
        vendorProducts.length) *
        10,
    ) / 10;
  const related = relatedProducts(product, 4);

  const description = `${product.name} est proposé par ${product.vendor}, à ${product.city}. ${
    condition === "Occasion" ? "Produit d'occasion" : "Produit neuf"
  }${category ? `, rayon ${category.name}` : ""}.${
    product.wholesale ? " Le vendeur propose aussi la vente en gros." : ""
  }${
    product.storage?.length
      ? ` Stockage disponible : ${product.storage.join(", ")}.`
      : ""
  }${
    product.colors?.length ? " Plusieurs coloris au choix." : ""
  } Avant de commander, échangez avec le vendeur sur WhatsApp pour confirmer les détails et les modalités de livraison.`;

  const crumbs = [
    { label: "Accueil", href: "/" },
    ...(category
      ? [{ label: category.name, href: `/rayon/${category.id}` }]
      : []),
  ];

  const infoItems: { icon: IconName; title: string; text: string }[] = [
    {
      icon: "shield",
      title: "Vendeur vérifié",
      text: `${product.vendor} est une boutique contrôlée.`,
    },
    {
      icon: "truck",
      title: "Livraison à convenir",
      text: "Convenez de la livraison directement avec le vendeur.",
    },
    {
      icon: "wallet",
      title: "Paiement flexible",
      text: "Mobile Money ou à la livraison, à convenir avec le vendeur.",
    },
  ];

  const details = [
    { label: "Référence", value: `MBF-${product.id}` },
    ...(category ? [{ label: "Rayon", value: category.name }] : []),
    { label: "État", value: condition },
    { label: "Ville", value: product.city },
    { label: "Vendeur", value: product.vendor },
  ];

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [product.image],
    description,
    ...(category ? { category: category.name } : {}),
    itemCondition:
      condition === "Occasion"
        ? "https://schema.org/UsedCondition"
        : "https://schema.org/NewCondition",
    offers: {
      "@type": "Offer",
      priceCurrency: "XOF",
      price: product.price,
      ...(siteUrl ? { url: `${siteUrl}/produit/${product.id}` } : {}),
      seller: { "@type": "Organization", name: product.vendor },
    },
  };

  return (
    <div className="grid grid-cols-1 gap-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav aria-label="Fil d'Ariane" className="pt-2 text-xs text-muted">
        <ol className="flex flex-wrap items-center gap-1.5">
          {crumbs.map((crumb) => (
            <li key={crumb.href} className="flex items-center gap-1.5">
              <Link href={crumb.href} className="hover:text-ink hover:underline">
                {crumb.label}
              </Link>
              <Icon name="chevr" size={12} />
            </li>
          ))}
          <li aria-current="page" className="min-w-0 font-semibold text-ink-soft">
            <span className="line-clamp-1">{product.name}</span>
          </li>
        </ol>
      </nav>

      <article className="rounded-md border border-line bg-surface">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)]">
          <div className="flex items-center justify-center rounded-t-md bg-photo p-4 sm:p-6 md:rounded-l-md md:rounded-tr-none">
            <div className="relative aspect-square w-full max-w-[460px] overflow-hidden rounded-sm">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 768px) 92vw, 340px"
                className="object-cover"
              />
              <span
                className={cn(
                  "absolute left-3 top-3 rounded-sm px-2.5 py-1 text-xs font-bold text-white",
                  condition === "Occasion" ? "bg-occasion" : "bg-price",
                )}
              >
                {condition}
              </span>
              {product.wholesale && (
                <span className="absolute bottom-3 left-3 rounded-sm bg-wholesale px-2.5 py-1 text-xs font-bold text-white">
                  Grossiste
                </span>
              )}
              <FavoriteButton
                productId={product.id}
                className="absolute right-3 top-3 z-10"
              />
            </div>
          </div>

          <div className="grid content-start gap-4 p-4 sm:p-6">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {category && (
                <Link
                  href={`/rayon/${category.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 font-bold text-price hover:bg-brand-line"
                >
                  <Icon name="grid" size={12} />
                  {category.name}
                </Link>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-2.5 py-1 font-semibold text-ink-soft">
                <Icon name="pin" size={12} />
                {product.city}
              </span>
            </div>

            <div>
              <h1 className="text-balance text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
                {product.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                <Rating value={product.rating} size={15} />
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-success">
                  <Icon name="check" size={14} />
                  Vendeur vérifié
                </span>
              </div>
              <p className="mt-1.5 text-sm text-muted">
                Vendu par{" "}
                <b className="font-semibold text-ink-soft">{product.vendor}</b>
              </p>
            </div>

            <div className="border-y border-line py-3">
              <p className="text-xs text-muted">Prix à l&apos;unité</p>
              <p className="tnum text-3xl font-extrabold leading-tight text-price">
                {formatPrice(product.price)}
              </p>
            </div>

            <ProductPurchase product={product} />

            <section
              aria-labelledby="tiers-title"
              className="rounded-md border border-line bg-canvas p-3"
            >
              <h2
                id="tiers-title"
                className="flex items-center gap-1.5 text-sm font-bold text-ink"
              >
                <Icon name="package" size={16} className="text-brand-strong" />
                Prix dégressif
              </h2>
              <dl className="mt-2 grid grid-cols-3 gap-2 text-center">
                {tiers.map((tier) => (
                  <div
                    key={tier.label}
                    className="rounded-sm border border-line bg-surface px-2 py-2"
                  >
                    <dt className="text-[11px] font-semibold text-muted">
                      {tier.label}
                    </dt>
                    <dd className="tnum text-sm font-extrabold text-price">
                      {formatPrice(tier.price)}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

          </div>
        </div>
      </article>

      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        {infoItems.map((item) => (
          <li
            key={item.title}
            className="flex items-start gap-2.5 rounded-md border border-line bg-surface p-3"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-soft text-brand-strong">
              <Icon name={item.icon} size={18} />
            </span>
            <span>
              <span className="block text-sm font-bold leading-tight text-ink">
                {item.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-muted">
                {item.text}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[minmax(0,1fr)_300px]">
        <section className="rounded-md border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-ink">
            Détails du produit
          </h2>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-ink-soft">
            {description}
          </p>
          <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
            {details.map((entry) => (
              <div
                key={entry.label}
                className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-sm"
              >
                <dt className="text-muted">{entry.label}</dt>
                <dd className="text-right font-semibold text-ink">
                  {entry.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <aside className="h-fit rounded-md border border-line bg-surface p-4 sm:p-5">
          <h2 className="text-lg font-extrabold tracking-tight text-ink">
            La boutique
          </h2>
          <div className="mt-3 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-lg font-extrabold text-brand"
            >
              {product.vendor.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate font-bold text-ink">{product.vendor}</p>
              <p className="text-xs text-muted">{product.city}</p>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
            <Rating value={vendorRating} size={14} />
            <span className="tnum text-xs text-muted">
              {vendorProducts.length} annonce
              {vendorProducts.length > 1 ? "s" : ""} en ligne
            </span>
          </div>
          <Link
            href={`/recherche?q=${encodeURIComponent(product.vendor)}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-link hover:underline"
          >
            Voir les annonces de ce vendeur
            <Icon name="chevr" size={14} />
          </Link>
        </aside>
      </div>

      <section>
        <SectionHeading title="Produits similaires" href="/rayons" />
        <ProductGrid products={related} />
      </section>
    </div>
  );
}
