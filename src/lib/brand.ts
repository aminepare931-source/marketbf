export const BRAND = "marketBF";
export const BRAND_TAGLINE = "Le marché en ligne";
export const DEFAULT_CITY = "Ouagadougou";

/**
 * Numéro WhatsApp de commande, au format international sans « + ».
 * À remplacer par le numéro réel du compte (ou via NEXT_PUBLIC_WHATSAPP).
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP ?? "22600000000";

export const SITE_DESCRIPTION =
  "marketBF : achetez et vendez près de chez vous. Produits, boutiques et vendeurs vérifiés au Burkina Faso.";

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
