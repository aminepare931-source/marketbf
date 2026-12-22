const priceFormatter = new Intl.NumberFormat("fr-FR", {
  maximumFractionDigits: 0,
});

export function formatPrice(value: number) {
  return `${priceFormatter.format(value)} F`;
}

export function formatRating(value: number) {
  return value.toFixed(1).replace(".", ",");
}
