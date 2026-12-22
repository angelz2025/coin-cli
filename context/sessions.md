# Session notes

A running log of work on coin-cli, newest session first.

## 2026-12-22: Architecture docs

**Goal:** draw the project's architecture and keep it up to date as the code changes.

- Drew the architecture on a whiteboard, linked from `context/architecture.md`.
- Added `context/architecture.md` with a Mermaid diagram. This is the main copy because it's versioned with the code. The whiteboard doesn't sync and is updated separately.
- Added `CLAUDE.md`, which tells Claude Code to keep the architecture file, README, whiteboard and these notes current.
- Checked the diagram's arrows against the imports in the code. No code changed.

## 2026-12-22: Refactor into ES modules

**Goal:** make the code easier to read and maintain by splitting `index.js` into modules, with identical output and no new dependencies.

### What changed

- `index.js` now only runs the steps and handles errors. The rest moved to `src/`:
  - `src/api.js`: `fetchTopCoins()`, the CoinGecko request
  - `src/format.js`: `formatPrice()` and `formatChange()`
  - `src/table.js`: `printTable()`, which builds and prints the table
  - `src/config.js`: currency, coin count and terminal colors
- Added `package.json` with `"type": "module"` and no dependencies.
- Updated `README.md` for the new layout, and added the refactor prompt with an explanation under "How this was developed".

### Decisions

- **Shared config file:** the currency and colors are used by several modules, so they live in `src/config.js`.
- **`package.json` is required:** the local Node.js is 18.17, which needs `"type": "module"` to use `import` in `.js` files.
- **Column colors:** each table column supplies its own text and color, instead of a special case for the last column.

### How it was checked

- The old and new versions were run on the same mocked API data and compared byte for byte: normal, missing and empty data, an HTTP error and a network error, each with colors on and off. Output, errors, requests and exit codes all matched.
- `node index.js` also ran correctly against the live API.
- The comparison used temporary scripts that aren't in the repository, so the project has no automated tests.

### Status

The refactor was merged into `main` and pushed to GitHub.
