#!/usr/bin/env node
import { fetchTopCoins } from './src/api.js';
import { COLORS, CURRENCY } from './src/config.js';
import { printTable } from './src/table.js';

async function main() {
  try {
    const coins = await fetchTopCoins();
    console.log(`\nTop ${coins.length} cryptocurrencies by market cap (${CURRENCY.toUpperCase()})\n`);
    printTable(coins);
    console.log(`${COLORS.dim}Source: CoinGecko · ${new Date().toLocaleString()}${COLORS.reset}\n`);
  } catch (error) {
    console.error(`${COLORS.red}Error:${COLORS.reset} ${error.message}`);
    process.exitCode = 1;
  }
}

main();
