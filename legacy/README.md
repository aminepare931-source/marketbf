# marketBF — marché en ligne (nom provisoire)

Marketplace pour le Burkina Faso : produits, boutiques, vendeurs, panier, commandes, messagerie et **Shopping en direct** (live de vente).
Le design s'inspire d'Amazon et d'Alibaba (mobile en priorité).

> Le nom « marketBF » est **provisoire**. Il se change à un seul endroit : la constante `BRAND` dans `js/legacy/05-catalog-and-helpers.js`
> (plus le `<title>` et les balises `<meta>` de `index.html`, et `manifest.webmanifest`).

## Démarrer

Aucune installation nécessaire : c'est un site statique (HTML, CSS, JavaScript).

```bash
npm run dev            # sert le site sur http://localhost:3000   (ou : python3 -m http.server 3000)
```

Ouvrir `index.html` directement dans le navigateur fonctionne aussi, mais la caméra du live demande `localhost` ou `https`.

## Structure

```
index.html                    page unique : structure + chargement des fichiers
manifest.webmanifest          installation sur l'écran d'accueil du téléphone (PWA)
assets/                       images (produits, rayons, bannières), polices, icônes
css/
  base.css                    thème et composants d'origine
  fonts.css                   police Plus Jakarta Sans
  enhancements/               styles des fonctionnalités ajoutées, un fichier par thème (01 → 14)
js/
  legacy/                     modules d'origine, 01 → 23, chargés dans l'ordre (ils partagent leurs variables)
  enhancements.js             GÉNÉRÉ par « npm run build » : ne pas modifier à la main
src/enhancements/             sources des fonctionnalités ajoutées, un fichier par fonctionnalité (00 → 13)
build.mjs                     assemble src/enhancements/ en js/enhancements.js
tests/smoke.py                test de fumée (Playwright)
```

### Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| Le nom du site, le numéro WhatsApp, les produits et rayons de démonstration | `js/legacy/05-catalog-and-helpers.js` |
| La liste des villes | `js/legacy/01-cities.js` |
| Les règles et le centre d'aide | `src/enhancements/04-auth-security.js` et `11-account-settings.js` |
| Tableau de bord vendeur, Mes annonces | `src/enhancements/05-…`, `06-…` |
| Fiche produit | `src/enhancements/07-product-page.js` |
| Filtres, catégories | `src/enhancements/09-…`, `10-…` |
| Compte et paramètres | `src/enhancements/11-account-settings.js` |
| Shopping en direct | `src/enhancements/12-shopping-live.js` |

Après une modification dans `src/enhancements/` : `npm run build` (Node 18 ou plus), puis commiter aussi `js/enhancements.js`.

## Déployer

Rien à compiler : `js/enhancements.js` est déjà dans le dépôt.

- **GitHub Pages** : Settings → Pages → Branch `main`, dossier `/ (root)`.
- **Vercel** ou **Netlify** : importer le dépôt, aucun framework, aucune commande de build, dossier de sortie = racine.

## Limites actuelles (à connaître)

- **Pas de serveur** : comptes, annonces, commandes et messages sont enregistrés dans le navigateur (`localStorage`) de chaque appareil.
  Deux personnes ne voient donc pas les mêmes données. Les mots de passe, le captcha et le blocage après 5 essais sont gérés côté navigateur : ce sont des garde-fous, pas une vraie sécurité.
- **Shopping en direct** : la vidéo passe en WebRTC entre onglets du même navigateur (démo). Pour des lives publics, il faut un service de streaming (LiveKit, Agora, Cloudflare Stream…) et un serveur.
- Les produits ajoutés pendant un direct (nom, prix, photo) ne sont pas des annonces du catalogue : le client écrit « Je le veux » au vendeur.

## Feuille de route conseillée

1. **Base de données et comptes** : Supabase (PostgreSQL, authentification, stockage des photos) pour partager les données entre utilisateurs.
2. **Migration progressive vers Next.js + TypeScript** : pages produits et boutiques rendues côté serveur (indispensable pour apparaître sur Google), puis composants React, page par page, en gardant l'ancien site actif.
3. **Paiement mobile** (Orange Money, Moov Money, Wave) via un agrégateur.
4. **Live public** avec un service de streaming.

## Tests

```bash
pip install playwright && playwright install chromium
npm run dev &                         # serveur sur le port 3000
BASE_URL=http://localhost:3000 python3 tests/smoke.py
```
