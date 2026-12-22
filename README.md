# coin-cli

A small Node.js command-line script that fetches the top 5 cryptocurrencies by market cap from the [CoinGecko API](https://www.coingecko.com/en/api) and prints them in a table.

```
Top 5 cryptocurrencies by market cap (USD)

┌───┬────────────────┬────────────┬────────────┐
│ # │ Name           │      Price │ 24h Change │
├───┼────────────────┼────────────┼────────────┤
│ 1 │ Bitcoin (BTC)  │ $47,785.00 │     +0.85% │
│ 2 │ Ethereum (ETH) │  $1,464.37 │     +0.62% │
│ 3 │ Tether (USDT)  │  $0.999744 │     +0.02% │
│ 4 │ USDC (USDC)    │  $0.999883 │     +0.00% │
│ 5 │ BNB (BNB)      │    $451.52 │     +0.85% │
└───┴────────────────┴────────────┴────────────┘
Source: CoinGecko · 12/12/2026, 5:28:34 PM
```

## Features

- Shows each coin's rank, name, current price in USD and 24-hour price change.
- Colors the 24-hour change green when it's up and red when it's down.
- Shows up to 6 decimal places for coins priced under a dollar.
- Turns colors off automatically when output isn't going to a terminal (for example, when piped to a file) or when the `NO_COLOR` environment variable is set.
- Prints a clear error message and exits with a failure code if the API request fails.
- Has no dependencies, because it uses the `fetch` built into Node.js.

## Requirements

- [Node.js](https://nodejs.org/) 18 or later

## Usage

```bash
git clone https://github.com/angelz2025/coin-cli.git
cd coin-cli
node index.js
```

There's nothing to install.

To change the currency or the number of coins shown, edit the constants at the top of `index.js`:

```js
const CURRENCY = 'usd';
const LIMIT = 5;
```

## How the code is organized

`index.js` is split into small sections:

| Section    | What it does |
|------------|--------------|
| Config     | API address, currency, coin count and terminal color codes |
| Data       | `fetchTopCoins()` calls the CoinGecko `/coins/markets` endpoint and keeps only the fields the table needs |
| Formatting | `formatPrice()` and `formatChange()` turn raw numbers into display text |
| Rendering  | `renderTable()` sizes each column to its contents and draws the table |
| Main       | Runs everything and handles errors |

## How this was developed

This project was written with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant for the terminal, using the Claude Opus 5.5 model.

### The prompt

The script was created from this single prompt:

> create a node script(index.js) that fetches the top 5 crypto prices from the CoinGecko API and prints them in a clean table - name, current price, 24-hour change. keep the code clean and organized.

### What happened

1. **Checked the setup.** Claude Code looked at the empty project folder and the installed Node.js version (18), and decided to use the built-in `fetch` so no packages were needed.
2. **Wrote `index.js`.** It wrote the script in the sections described above, using CoinGecko's free `/coins/markets` endpoint sorted by market cap.
3. **Tested it.** It ran `node index.js` against the live API to confirm the table printed correctly.
4. **Fixed a problem found in testing.** The test run showed raw color codes (like `[32m`) in the output, because the output was being captured instead of shown in a terminal. Claude Code added a check so colors are only used in a real terminal, and also respects the `NO_COLOR` convention. It then ran the script again to confirm the output was clean.
5. **Published it.** The code was committed and pushed to this GitHub repository.

## Notes

- CoinGecko's free API has rate limits. If you run the script many times in a row, it may return an error until the limit resets.
- Prices come from CoinGecko and are for information only.
