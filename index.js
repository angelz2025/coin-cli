#!/usr/bin/env node
'use strict';

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

const API_URL = 'https://api.coingecko.com/api/v3/coins/markets';
const CURRENCY = 'usd';
const LIMIT = 5;

// Disable ANSI colors when output isn't a terminal (e.g. piped to a file).
const USE_COLOR = process.stdout.isTTY && !process.env.NO_COLOR;
const ansi = (code) => (USE_COLOR ? `\x1b[${code}m` : '');

const COLORS = {
  reset: ansi(0),
  bold: ansi(1),
  dim: ansi(2),
  green: ansi(32),
  red: ansi(31),
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

async function fetchTopCoins(limit = LIMIT) {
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

  return coins.map((coin) => ({
    rank: coin.market_cap_rank,
    name: `${coin.name} (${coin.symbol.toUpperCase()})`,
    price: coin.current_price,
    change24h: coin.price_change_percentage_24h,
  }));
}

// ---------------------------------------------------------------------------
// Formatting
// ---------------------------------------------------------------------------

const priceFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: CURRENCY.toUpperCase(),
  minimumFractionDigits: 2,
  maximumFractionDigits: 6,
});

function formatPrice(price) {
  return price == null ? 'N/A' : priceFormatter.format(price);
}

function formatChange(change) {
  if (change == null) return { text: 'N/A', color: COLORS.dim };
  const sign = change >= 0 ? '+' : '';
  return {
    text: `${sign}${change.toFixed(2)}%`,
    color: change >= 0 ? COLORS.green : COLORS.red,
  };
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------

function renderTable(coins) {
  const columns = [
    { header: '#', align: 'right', value: (c) => String(c.rank ?? '-') },
    { header: 'Name', align: 'left', value: (c) => c.name },
    { header: 'Price', align: 'right', value: (c) => formatPrice(c.price) },
    { header: '24h Change', align: 'right', value: (c) => formatChange(c.change24h).text },
  ];

  const rows = coins.map((coin) => columns.map((col) => col.value(coin)));

  const widths = columns.map((col, i) =>
    Math.max(col.header.length, ...rows.map((row) => row[i].length))
  );

  const pad = (text, i) =>
    columns[i].align === 'right' ? text.padStart(widths[i]) : text.padEnd(widths[i]);

  const line = (left, mid, right) =>
    left + widths.map((w) => '─'.repeat(w + 2)).join(mid) + right;

  const output = [];
  output.push(line('┌', '┬', '┐'));
  output.push(
    '│' + columns.map((col, i) => ` ${COLORS.bold}${pad(col.header, i)}${COLORS.reset} `).join('│') + '│'
  );
  output.push(line('├', '┼', '┤'));

  rows.forEach((row, r) => {
    const { color } = formatChange(coins[r].change24h);
    const cells = row.map((cell, i) => {
      const padded = pad(cell, i);
      // Colorize only the 24h change column (last column).
      return i === columns.length - 1 ? ` ${color}${padded}${COLORS.reset} ` : ` ${padded} `;
    });
    output.push('│' + cells.join('│') + '│');
  });

  output.push(line('└', '┴', '┘'));
  return output.join('\n');
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

async function main() {
  try {
    const coins = await fetchTopCoins();
    console.log(`\nTop ${coins.length} cryptocurrencies by market cap (${CURRENCY.toUpperCase()})\n`);
    console.log(renderTable(coins));
    console.log(`${COLORS.dim}Source: CoinGecko · ${new Date().toLocaleString()}${COLORS.reset}\n`);
  } catch (error) {
    console.error(`${COLORS.red}Error:${COLORS.reset} ${error.message}`);
    process.exitCode = 1;
  }
}

main();
