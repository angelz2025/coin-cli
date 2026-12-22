# coin-cli

A small Node.js command-line script that fetches the top 5 cryptocurrencies by market cap from the [CoinGecko API](https://www.coingecko.com/en/api) and prints them in a table.

prompt: create a node script(index.js) that fetches the top 5 crypto prices from the CoinGecko API and prints them in a clean table - name, current price, 24-hour change. keep the code clean and organized.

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

## New to the team?

Start with the [onboarding guide](ONBOARDING.md). It covers how the team uses Claude Code, a setup checklist and team tips. For a guided walkthrough, open [this link](https://claude.ai/claude-code/onboard/cSrrmG2Z6HYl) in Claude Code, or paste `ONBOARDING.md` into a Claude Code session.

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

To change the currency or the number of coins shown, edit the constants at the top of `src/config.js`:

```js
export const CURRENCY = 'usd';
export const LIMIT = 5;
```

## How the code is organized

The code is split into small ES modules:

| File            | What it does |
|-----------------|--------------|
| `index.js`      | Runs everything and handles errors |
| `src/config.js` | Currency, coin count and terminal color codes |
| `src/api.js`    | `fetchTopCoins()` calls the CoinGecko `/coins/markets` endpoint and keeps only the fields the table needs |
| `src/format.js` | `formatPrice()` and `formatChange()` turn raw numbers into display text |
| `src/table.js`  | `printTable()` sizes each column to its contents and prints the table |

## Working with Git and GitHub

A quick guide to getting the code, making changes and publishing them.

### Quick update: push a change to GitHub

Once the repository is set up, this is all you need after changing a feature or fixing something. Run these in the project folder:

```bash
git add .
git commit -m "Describe what you changed"
git push
```

- `git add .` stages every changed file in the folder.
- `git commit -m "..."` saves those changes as a snapshot, with a short message describing them, for example `"Show top 10 coins instead of 5"`.
- `git push` uploads the commit to GitHub.

Run `git status` first if you want to check which files will be included.

### One-time setup

1. Install Git. On a Mac, run `git --version`, and macOS will offer to install it if it's missing. On other systems, use [git-scm.com](https://git-scm.com/downloads).
2. Tell Git who you are. This name and email are attached to your commits:
   ```bash
   git config --global user.name "Your Name"
   git config --global user.email "you@example.com"
   ```
3. Set up sign-in to GitHub. GitHub doesn't accept your account password for `git push`. Use one of these instead:
   - **GitHub CLI (easiest):** install it (`brew install gh` on a Mac), then run `gh auth login` and follow the prompts.
   - **Personal access token:** create one at [github.com/settings/tokens](https://github.com/settings/tokens). Choose **Generate new token (classic)**, tick the **repo** scope and copy the token. GitHub only shows it once. When `git push` asks for a password, paste the token.

   To find that page through the menus: click your profile picture (top right) → **Settings** → scroll to the bottom of the left sidebar → **Developer settings** → **Personal access tokens** → **Tokens (classic)**.

### Get a copy of the code

```bash
git clone https://github.com/angelz2025/coin-cli.git
cd coin-cli
```

### Everyday workflow

```bash
git pull                              # get the latest changes from GitHub
# ...edit files...
git status                            # see which files changed
git diff                              # see exactly what changed
git add .                             # stage all changes (or: git add index.js)
git commit -m "Describe your change"  # save a snapshot locally
git push                              # upload your commits to GitHub
```

`git log --oneline` lists past commits.

### Working on a branch

Branches let you try a change without touching `main`:

```bash
git switch -c my-feature           # create a new branch and switch to it
# ...edit, add, commit...
git push -u origin my-feature      # publish the branch to GitHub
```

Then open a pull request on GitHub to merge it into `main`. You can also merge it locally with `git switch main && git merge my-feature && git push`.

### Publishing a new project to GitHub

This is how this repository was first published:

1. Create an empty repository at [github.com/new](https://github.com/new). Don't add a README, `.gitignore` or license, so the repository starts empty.
2. In the project folder, run:
   ```bash
   git init
   git add .
   git commit -m "First commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```

### Troubleshooting

| Error | Fix |
|-------|-----|
| `Password authentication is not supported` or `Invalid username or token` | Use a personal access token or `gh auth login` (see setup above). If an old password is saved on a Mac, clear it: `printf "protocol=https\nhost=github.com\n\n" \| git credential-osxkeychain erase`, then push again. |
| `remote origin already exists` | The remote is already set up, so skip `git remote add` and just run `git push`. Check it with `git remote -v`. |
| `Repository not found` | Check that the repository exists on GitHub and that the URL in `git remote -v` is spelled correctly. |
| `rejected ... fetch first` or `non-fast-forward` | GitHub has commits you don't have yet. Run `git pull`, fix any conflicts, then `git push`. |
| `not a git repository` | You're not in the project folder, or `git init` hasn't been run there. |

## How this was developed

This project was written with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding assistant for the terminal. The first version used the Claude Opus 5.5 model, and the later refactor used Claude Opus 5.6.

### The first prompt: create the script

The script was created from this single prompt:

> create a node script(index.js) that fetches the top 5 crypto prices from the CoinGecko API and prints them in a clean table - name, current price, 24-hour change. keep the code clean and organized.

### What happened

1. **Checked the setup.** Claude Code looked at the empty project folder and the installed Node.js version (18), and decided to use the built-in `fetch` so no packages were needed.
2. **Wrote `index.js`.** It wrote the script as a single file, using CoinGecko's free `/coins/markets` endpoint sorted by market cap.
3. **Tested it.** It ran `node index.js` against the live API to confirm the table printed correctly.
4. **Fixed a problem found in testing.** The test run showed raw color codes (like `[32m`) in the output, because the output was being captured instead of shown in a terminal. Claude Code added a check so colors are only used in a real terminal, and also respects the `NO_COLOR` convention. It then ran the script again to confirm the output was clean.
5. **Published it.** The code was committed and pushed to this GitHub repository. The first push failed with a GitHub sign-in error, which was fixed by setting up GitHub sign-in (see the Git guide above).
6. **Documented it.** Follow-up prompts asked Claude Code to add this README, explain how the code was developed, and add instructions for using Git.

### The second prompt: refactor into modules

Once the script worked, a second prompt asked for a cleaner structure:

> Refactor this for readability and maintainability. Split it into focused ES modules: an API module for the CoinGecko fetch, a format module for the price and change helpers, and a table module for the printing. Keep the output identical and don't add any dependencies.

The prompt says how to split the code and sets two limits: the output can't change, and no packages can be added. That makes the result easy to check.

### What changed

1. **Split the code by job.** Fetching, formatting and table printing each moved into their own file in `src/`, so you can change one without reading the rest. `index.js` now only runs the steps and handles errors.
2. **Added a shared config file.** Several modules need the currency and the terminal colors, so those settings live in `src/config.js` instead of being repeated.
3. **Added `package.json`.** Its `"type": "module"` setting lets Node.js 18 use `import` and `export` in `.js` files. It lists no dependencies.
4. **Simplified the table code.** Each column now supplies its own text and color, which replaced a special case for coloring the last column.
5. **Checked that the output stayed the same.** Claude Code ran the old and new versions on the same sample data and compared the results byte for byte. The runs covered normal, missing and empty data, failed requests, and colors on and off. Everything matched, and the new version also ran correctly against the live API.

## Notes

- CoinGecko's free API has rate limits. If you run the script many times in a row, it may return an error until the limit resets.
- Prices come from CoinGecko and are for information only.
