import { COLORS, CURRENCY } from './config.js';

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: CURRENCY.toUpperCase(),
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

export function formatPrice(price) {
  return price == null ? 'N/A' : priceFormatter.format(price);
}

export function formatChange(change) {
  if (change == null) return { text: 'N/A', color: COLORS.dim };
  const isUp = change >= 0;
  return {
    text: `${isUp ? '+' : ''}${change.toFixed(2)}%`,
    color: isUp ? COLORS.green : COLORS.red,
  };
}
