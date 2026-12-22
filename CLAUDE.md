# coin-cli

A Node.js 18+ command-line script that prints the top 5 cryptocurrencies by market cap. Run it with `node index.js`. It uses ES modules and has no dependencies.

Read `context/architecture.md` for how the files fit together, and `context/sessions.md` for past work and decisions.

## Keep the docs in step with the code

When files are added, removed or renamed, change jobs, or pass data differently:

1. Update `context/architecture.md` in the same commit. It is the main copy of the architecture.
2. Update "How the code is organized" in `README.md` if it no longer matches.
3. Update the whiteboard linked from `context/architecture.md` to match. Read the board first and change only what is out of date, because people may have edited it. If you can't access it, tell the user it still needs updating.

After a session that changes the project, add a short dated entry at the top of `context/sessions.md`: the goal, what changed, decisions and how it was checked.
