# marketBF — marché en ligne (nom provisoire)

Marketplace pour le Burkina Faso : produits, boutiques, vendeurs, panier, commandes, messagerie et **Shopping en direct** (live de vente).
Le design s'inspire d'Amazon et d'Alibaba (mobile en priorité).

> Le nom « marketBF » est **provisoire**. Il se change dans la constante `BRAND` de `public/js/legacy/05-catalog-and-helpers.js`,
> dans `app/layout.tsx` (titre et balises meta) et dans `app/manifest.ts`.

## Next.js

Le site tourne maintenant sur **Next.js 15 (App Router) + TypeScript + React 19**.
L'application d'origine est conservée telle quelle : la page `/` (`app/page.tsx`) sert la coquille HTML de `legacy/shell.html`
et les scripts de `public/js/` s'exécutent dans le même ordre qu'avant. React ne réécrit jamais ce contenu.
Les nouvelles pages peuvent être écrites en React, route par route, dans `app/`, sans casser l'existant (migration progressive).

## Démarrer

Node 18.18 ou plus.

```bash
npm install
npm run dev            # http://localhost:3000 (rechargement automatique)
npm run build          # assemble src/enhancements/ puis compile Next.js
npm start              # sert la version compilée sur http://localhost:3000
```

La caméra du live demande `localhost` ou `https`.

## Structure

```
app/
  layout.tsx                  <html>, titre, balises meta, styles de base
  page.tsx                    page d'accueil : rend legacy/shell.html tel quel
  manifest.ts                 installation sur l'écran d'accueil du téléphone (PWA)
legacy/shell.html             structure HTML de l'application d'origine + chargement des CSS/JS
public/
  assets/                     images (produits, rayons, bannières), polices, icônes
  css/
    base.css                  thème et composants d'origine
    fonts.css                 police Plus Jakarta Sans
    enhancements/             styles des fonctionnalités ajoutées, un fichier par thème (01 → 14)
  js/
    legacy/                   modules d'origine, 01 → 23, chargés dans l'ordre (ils partagent leurs variables)
    enhancements.js           GÉNÉRÉ par « npm run build:legacy » : ne pas modifier à la main
src/enhancements/             sources des fonctionnalités ajoutées, un fichier par fonctionnalité (00 → 13)
build.mjs                     assemble src/enhancements/ en public/js/enhancements.js
tests/smoke.py                test de fumée (Playwright)
```

### Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Le titre et la description pour Google | `app/layout.tsx` |
| Le nom du site, le numéro WhatsApp, les produits et rayons de démonstration | `public/js/legacy/05-catalog-and-helpers.js` |
| La liste des villes | `public/js/legacy/01-cities.js` |
| Les règles et le centre d'aide | `src/enhancements/04-auth-security.js` et `11-account-settings.js` |
| Tableau de bord vendeur, Mes annonces | `src/enhancements/05-…`, `06-…` |
| Fiche produit | `src/enhancements/07-product-page.js` |
| Filtres, catégories | `src/enhancements/09-…`, `10-…` |
| Compte et paramètres | `src/enhancements/11-account-settings.js` |
| Shopping en direct | `src/enhancements/12-shopping-live.js` |

Après une modification dans `src/enhancements/` : `npm run build:legacy` (ou `npm run build`), puis commiter aussi `public/js/enhancements.js`.

### Ajouter une page en React

Créer un dossier dans `app/`, par exemple `app/boutique/[id]/page.tsx`. Elle sera rendue côté serveur (bon pour Google)
et accessible à l'adresse `/boutique/123`. La page d'accueil existante n'est pas modifiée.

## Déployer

- **Vercel** (recommandé) : importer le dépôt, Vercel détecte Next.js automatiquement. Aucun réglage nécessaire.
- **Netlify** : importer le dépôt, Next.js est détecté automatiquement.
- GitHub Pages ne fait plus l'affaire tel quel : il ne sait pas compiler Next.js.

## Limites actuelles (à connaître)

- **Pas de serveur** : comptes, annonces, commandes et messages sont enregistrés dans le navigateur (`localStorage`) de chaque appareil.
  Deux personnes ne voient donc pas les mêmes données. Les mots de passe, le captcha et le blocage après 5 essais sont gérés côté navigateur : ce sont des garde-fous, pas une vraie sécurité.
- **Shopping en direct** : la vidéo passe en WebRTC entre onglets du même navigateur (démo). Pour des lives publics, il faut un service de streaming (LiveKit, Agora, Cloudflare Stream…) et un serveur.
- Les produits ajoutés pendant un direct (nom, prix, photo) ne sont pas des annonces du catalogue : le client écrit « Je le veux » au vendeur.

## Feuille de route conseillée

1. **Base de données et comptes** : Supabase (PostgreSQL, authentification, stockage des photos) pour partager les données entre utilisateurs.
2. **Suite de la migration Next.js** (la base est en place) : pages produits et boutiques rendues côté serveur (indispensable pour apparaître sur Google), puis composants React, page par page, en gardant l'ancien site actif.
3. **Paiement mobile** (Orange Money, Moov Money, Wave) via un agrégateur.
4. **Live public** avec un service de streaming.

## Tests

```bash
pip install playwright && playwright install chromium
npm run build && npm start &          # serveur sur le port 3000
BASE_URL=http://localhost:3000 python3 tests/smoke.py
```
