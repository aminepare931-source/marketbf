const priceFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

export function formatPrice(value: number) {
  return `${priceFormatter.format(value)} F`;
}
