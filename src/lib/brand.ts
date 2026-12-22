export const BRAND = "marketBF";
export const BRAND_TAGLINE = "Le marché en ligne";
export const DEFAULT_CITY = "Ouagadougou";

/**
 * Numéro WhatsApp de commande, au format international sans « + ».
 * Tant qu'il est vide ou qu'il vaut le placeholder, le bouton de commande
 * reste désactivé : aucun lien ne doit envoyer vers un faux numéro.
 */
const RAW_WHATSAPP = (process.env.NEXT_PUBLIC_WHATSAPP ?? "").replace(
  /\D/g,
  "",
);

export const WHATSAPP_NUMBER = RAW_WHATSAPP;
export const WHATSAPP_READY =
  RAW_WHATSAPP.length >= 8 && RAW_WHATSAPP !== "22600000000";

export const SITE_DESCRIPTION =
  "marketBF : achetez et vendez près de chez vous. Produits, boutiques et annonces locales au Burkina Faso.";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
