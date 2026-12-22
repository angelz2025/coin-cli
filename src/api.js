import { CURRENCY, LIMIT } from './config.js';

const API_URL = 'https://api.coingecko.com/api/v3/coins/markets';

// Keep only the fields the table needs.
function toCoin(raw) {
  return {
    rank: raw.market_cap_rank,
    name: `${raw.name} (${raw.symbol.toUpperCase()})`,
    price: raw.current_price,
    change24h: raw.price_change_percentage_24h,
  };
}

export async function fetchTopCoins(limit = LIMIT) {
  const params = new URLSearchParams({
    vs_currency: CURRENCY,
    order: 'market_cap_desc',
    per_page: String(limit),
    page: '1',
    price_change_percentage: '24h',
  });

  const response = await fetch(`${API_URL}?${params}`, {
    headers: { accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`CoinGecko API responded with ${response.status} ${response.statusText}`);
  }

  const coins = await response.json();
  return coins.map(toCoin);
}
