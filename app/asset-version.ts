// Version des fichiers de public/ (js, css) : change à chaque déploiement pour que les navigateurs
// puissent les garder en cache longtemps sans jamais servir une ancienne version.
export const ASSET_VERSION = (process.env.VERCEL_GIT_COMMIT_SHA || String(Date.now())).slice(0, 10);
