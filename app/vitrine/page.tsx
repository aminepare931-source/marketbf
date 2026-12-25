import type { CSSProperties } from "react";
import { ASSET_VERSION } from "../asset-version";

// Page statique : la vitrine ne dépend d'aucune donnée.
export const dynamic = "force-static";

export const metadata = {
  title: "marketBF — La vitrine",
  description:
    "Le marché en ligne du Burkina Faso : achetez, vendez et suivez les directs, près de chez vous.",
};

/** Délai d'apparition de l'élément (variable CSS --d). */
const d = (v: string): CSSProperties => ({ ["--d"]: v } as CSSProperties);

/* Retire le loader de démarrage du layout racine (il ne concerne que la page d'accueil legacy). */
const BOOT_FIX = "document.documentElement.classList.remove('mbf-boot');";

/* Menu mobile + sécurité de l'entrée en cascade (comme la vitrine de référence) :
   si les animations CSS ne se lancent pas, tout reste visible au lieu de disparaître. */
const VITRINE_JS = `(function () {
  var appearEls = document.querySelectorAll('.vitrine .appear, .vitrine-media');
  appearEls.forEach(function (el) {
    el.addEventListener('animationend', function (e) {
      if (e.target === el) el.classList.add('is-in');
    }, { once: true });
  });
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      var anyRunning = Array.prototype.some.call(
        document.querySelectorAll('.vitrine .appear'),
        function (el) {
          var anims = typeof el.getAnimations === 'function' ? el.getAnimations() : [];
          return anims.some(function (a) {
            return a.playState === 'running' || a.playState === 'finished' || a.playState === 'pending';
          });
        }
      );
      if (!anyRunning) {
        document.querySelectorAll('.vitrine .appear, .vitrine-media').forEach(function (el) {
          el.classList.add('is-in');
        });
      }
    });
  });

  var burger = document.getElementById('vitrine-burger');
  var backdrop = document.getElementById('menu-backdrop');
  var nav = document.getElementById('vitrine-nav');
  if (!burger || !nav) return;

  function setMenu(open) {
    document.body.classList.toggle('vitrine-menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  }
  burger.addEventListener('click', function () {
    setMenu(!document.body.classList.contains('vitrine-menu-open'));
  });
  if (backdrop) backdrop.addEventListener('click', function () { setMenu(false); });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });
  window.addEventListener('resize', function () {
    if (window.matchMedia('(min-width: 901px)').matches) setMenu(false);
  });
})();`;

const SPARKLE_PATH =
  "M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z";

function LogoMark() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="1.5" y="1.5" width="21" height="21" rx="6.5" fill="#ff6a00" />
      <path
        d="M8.6 8.2V7a3.4 3.4 0 0 1 6.8 0v1.2"
        stroke="#ffffff"
        strokeWidth="1.7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M6.9 8.2h10.2l-.9 9.3a1.8 1.8 0 0 1-1.8 1.6H9.6a1.8 1.8 0 0 1-1.8-1.6l-.9-9.3Z"
        fill="#ffffff"
      />
      <circle cx="10.4" cy="12.6" r="0.95" fill="#ff6a00" />
      <circle cx="13.6" cy="12.6" r="0.95" fill="#ff6a00" />
    </svg>
  );
}

export default function VitrinePage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap"
      />
      <link rel="stylesheet" href={`/css/vitrine.css?v=${ASSET_VERSION}`} />

      <div className="vitrine">
        <div className="grain" aria-hidden="true"></div>

        <div className="vitrine-media" aria-hidden="true">
          <img src="/assets/hero/hero-1.webp" alt="" loading="eager" decoding="async" />
        </div>

        <div className="vitrine-page">
          <div className="menu-backdrop" id="menu-backdrop"></div>

          <header className="header">
            <a className="logo appear appear--scale" style={d("0.08s")} href="/" aria-label="marketBF, accueil">
              <LogoMark />
              <span>market<span className="logo-suffix">BF</span></span>
            </a>

            <nav id="vitrine-nav" aria-label="Principale">
              <a className="pill appear appear--scale" style={d("0.16s")} href="#annonces">Annonces</a>
              <a className="pill appear appear--soft" style={d("0.28s")} href="#boutiques">Boutiques</a>
              <a className="pill appear appear--scale" style={d("0.40s")} href="#live">En direct</a>
              <a className="pill appear appear--soft" style={d("0.52s")} href="#vendre">Vendre</a>
            </nav>

            <a className="btn btn-ghost header-cta appear appear--scale" style={d("0.34s")} href="#vendre">
              Vendre sur marketBF
            </a>
            <button
              className="burger appear appear--scale"
              style={d("0.34s")}
              id="vitrine-burger"
              aria-controls="vitrine-nav"
              aria-expanded="false"
              aria-label="Ouvrir le menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </header>

          <main className="hero" id="vitrine-top">
            <div className="hero-copy">
              <div className="badge appear appear--pop" style={d("0.22s")}>
                <svg className="badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d={SPARKLE_PATH} />
                </svg>
                <span>Le marché en ligne du Burkina Faso</span>
              </div>

              <h1>
                <span className="headline-line appear appear--mask" style={d("0.42s")}>
                  Le marché de votre ville,
                </span>
                <span className="headline-line appear appear--mask" style={d("0.62s")}>
                  <em>toujours</em> ouvert.
                </span>
              </h1>

              <p className="lede appear appear--soft" style={d("0.82s")}>
                Produits, boutiques et shopping en direct : achetez et vendez près de chez vous.
                Discutez avec le vendeur, commandez en quelques minutes.
              </p>

              <div className="hero-actions">
                <a className="btn btn-solid appear appear--btn" style={d("0.96s")} href="#vendre">
                  Commencer à vendre
                </a>
                <a className="btn btn-ghost appear appear--side" style={d("1.10s")} href="#annonces">
                  Voir les annonces
                </a>
              </div>
            </div>
          </main>

          <footer className="stats">
            <div className="stat appear appear--stat" style={d("1.12s")}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5.8 8.2h12.4l-1 9.6a2 2 0 0 1-2 1.8H8.8a2 2 0 0 1-2-1.8l-1-9.6Z" />
                <path d="M9 8.2V7a3 3 0 0 1 6 0v1.2" />
              </svg>
              <span>Achetez, vendez, diffusez en direct</span>
            </div>

            <div className="stat appear appear--stat" style={d("1.28s")}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H9l-4 3.5V16" />
                <circle cx="9" cy="10" r="0.9" fill="currentColor" stroke="none" />
                <circle cx="12.5" cy="10" r="0.9" fill="currentColor" stroke="none" />
                <circle cx="16" cy="10" r="0.9" fill="currentColor" stroke="none" />
              </svg>
              <span>Une messagerie avec chaque vendeur</span>
            </div>

            <div className="stat appear appear--stat" style={d("1.44s")}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="7" y="2.8" width="10" height="18.4" rx="2.6" />
                <path d="M10.5 18.6h3" />
              </svg>
              <span>Pensé mobile, pensé pour le terrain</span>
            </div>
          </footer>
        </div>
      </div>

      <script dangerouslySetInnerHTML={{ __html: BOOT_FIX }} />
      <script dangerouslySetInnerHTML={{ __html: VITRINE_JS }} />
    </>
  );
}
