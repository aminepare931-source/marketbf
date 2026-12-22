# marketBF — Le marché en ligne (Next.js)

Réécriture de marketBF en **Next.js 16 (App Router) + TypeScript + Tailwind CSS v4**.
Le site d'origine (HTML/CSS/JS statique) est conservé dans [`legacy/`](legacy/) pour référence ; la branche `main` contient toujours l'ancienne version.

## Démarrer

Prérequis : Node.js 20.9 ou plus récent, npm.

```bash
npm install
cp .env.example .env.local   # facultatif en local, voir « Variables d'environnement »
npm run dev                  # http://localhost:3000
```

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production (52 pages statiques + `/recherche` dynamique) |
| `npm run start` | Serveur de production |
| `npm run lint` | ESLint (config Next.js, `legacy/` ignoré) |

## Variables d'environnement

| Variable | Rôle | Défaut |
|---|---|---|
| `NEXT_PUBLIC_WHATSAPP` | Numéro WhatsApp de commande, format international sans « + » | vide (bouton de commande désactivé) |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site (metadataBase, images Open Graph, JSON-LD) | `http://localhost:3000` |

> **Commande WhatsApp** : tant que `NEXT_PUBLIC_WHATSAPP` est vide ou vaut le placeholder `22600000000`, le bouton « Commander sur WhatsApp » est désactivé et aucun lien `wa.me` n'est généré. Renseignez le vrai numéro puis reconstruisez (`NEXT_PUBLIC_*` est intégré au build).

## Ce qui est en place (étape 1)

- **Fondations** : tokens de design dans `src/app/globals.css` (`@theme`), police Plus Jakarta Sans auto-hébergée (`src/fonts`, `next/font/local`), composants UI et layout (en-tête, barre latérale, rail panier, navigation mobile, pied de page).
- **Accueil `/`** : bandeau des rayons, carrousel hero, bandeau d'infos pratiques, « À découvrir », « Sélection de la semaine », « Tout le marché » avec onglets (Tous / Nouveautés / Occasion). Aucun classement par popularité ni note inventée.
- **Fiche produit `/produit/[id]`** : fil d'Ariane, galerie, badges (Neuf / Occasion / Grossiste), prix dégressif réservé aux annonces Grossiste (−10 % dès 10 pièces, −20 % dès 50), coloris / stockage, quantité, ajout au panier, commande WhatsApp (désactivée sans numéro réel), carte boutique (nombre d'annonces réel), détails, produits similaires, JSON-LD `Product` (sans note agrégée, faute d'avis réels).
- **Rayons** : `/rayons` (les 36 rayons avec compteur d'annonces réel) et `/rayon/[id]` (bannière, filtres Tout / Nouveautés / Grossistes / Occasion, tri par prix, état vide explicite).
- **Recherche `/recherche?q=`** : produits, rayons et boutiques, insensible aux accents (« telephone » trouve « Téléphones »).
- **Favoris `/favoris`** et **page 404**.
- **Panier, favoris et ville** enregistrés dans le `localStorage` du navigateur (`mbf-next-cart`, `mbf-next-favorites`, `mbf-next-city`), synchronisés entre onglets. Le tiroir panier applique les prix dégressifs des produits Grossiste et, si un numéro réel est configuré, génère le message WhatsApp.
- **Accessibilité et charte** : contrastes vérifiés (≥ 4,5:1), focus visible, cibles ≥ 44 px, `prefers-reduced-motion` respecté, libellés de champs, pas de lien mort ni de faux bouton.

## Ce qui n'existe pas encore

Ces éléments ne sont pas construits et ne sont donc **pas annoncés comme disponibles** dans l'interface (mention « Bientôt » dans la barre latérale et le pied de page) :

- comptes clients et vendeurs, publication d'annonces ;
- messagerie interne, commandes et suivi, paiement Mobile Money en ligne ;
- boutiques, live shopping, suivi de prix ;
- synchronisation du panier / des favoris entre appareils (stockage local uniquement) ;
- mode sombre (non prévu en v1) et service worker / installation PWA.

Autres limites assumées :

- le catalogue est un **mock** de 10 annonces reprises du site existant (`src/lib/data/products.ts`), sans stock ni avis ; aucune note, aucun badge de vérification ni statistique de confiance n'est affiché ;
- les prix dégressifs ne s'appliquent qu'aux annonces marquées « Grossiste » ;
- aucun paiement n'est traité sur le site : la commande se conclut avec le vendeur (Mobile Money ou à la livraison). Le bouton WhatsApp reste désactivé tant que `NEXT_PUBLIC_WHATSAPP` n'est pas configuré.

## Structure

```
src/
  app/                 pages (App Router), layout, globals.css, not-found
  components/
    layout/            SiteHeader, SearchBar, SideNav, RightRail, MobileNav, SiteFooter
    home/              HeroCarousel, RayonStrip, TrustStrip, DealsRow, HomeTabs
    product/           ProductCard, ProductGrid, ProductPurchase, RayonProducts, FavoritesList
    shop/              ShopProvider (panier/favoris/ville), CartDrawer, FavoriteButton, Toast
    ui/                Button, Icon, SectionHeading, EmptyState
  lib/
    brand.ts           nom, numéro WhatsApp, lien wa.me, drapeau WHATSAPP_READY
    data/              produits, rayons, villes, contenus d'accueil (mock)
    types.ts           types Category, Product
    format.ts, cn.ts   formatage prix, concaténation de classes
  fonts/               Plus Jakarta Sans (400 à 800, woff2)
public/
  assets/              images produits, rayons, hero, icônes (reprises du site existant)
  manifest.webmanifest
legacy/                ancien site statique (référence, non compilé)
```

## Données : du mock vers Supabase

L'étape 1 s'appuie sur des types (`src/lib/types.ts`) et des données mock (`src/lib/data/`). Les pages serveur lisent ces données via les helpers de `src/lib/data/products.ts` (`getProduct`, `searchProducts`, `productsByCategory`, `categoryCounts`, `relatedProducts`, `priceForQty`…). Brancher Supabase reviendra à remplacer ces helpers par des requêtes (produits, rayons, villes), sans changer les composants.

## Déploiement

Le projet se déploie tel quel sur Vercel (ou tout hébergeur Node.js) :

1. importer le dépôt, choisir la branche `nextjs` (puis `main` après fusion) ;
2. définir `NEXT_PUBLIC_SITE_URL`, et `NEXT_PUBLIC_WHATSAPP` seulement si un vrai numéro est disponible (sinon laisser vide) ;
3. build `npm run build`, démarrage `npm run start`.

## Ancien site

`legacy/` contient l'application statique d'origine (html, css, js, tests, README). Elle n'est ni compilée par Next.js ni lintée ; elle sert de référence pour les contenus, les images et les parcours.
