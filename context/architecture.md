# Architecture

coin-cli prints the top 5 cryptocurrencies by market cap. Solid arrows show where the data goes. Dotted arrows show which files use the shared settings.

```mermaid
flowchart LR
    gecko["CoinGecko API"]
    terminal["Terminal"]

    subgraph project["coin-cli"]
        api["src/api.js<br/>fetches the coins"]
        index["index.js<br/>runs each step, handles errors"]
        table["src/table.js<br/>prints the table"]
        format["src/format.js<br/>turns numbers into text"]
        config["src/config.js<br/>shared settings"]
    end

    gecko -->|JSON| api
    api -->|coins| index
    index -->|coins| table
    format -->|text and color| table
    table -->|table| terminal
    index -->|title, source, errors| terminal

    config -.-> api
    config -.-> index
    config -.-> format
    config -.-> table
```

## Where to make a change

| To change | Edit |
|---|---|
| Currency, number of coins or terminal colors | `src/config.js` |
| How data is fetched, or a fix for a CoinGecko API change | `src/api.js` |
| How prices and percentages look | `src/format.js` |
| Table columns or layout | `src/table.js` |
| The order of steps, the title and source lines, or error handling | `index.js` |

## Whiteboard version

There's also an [editable whiteboard](https://claude.ai/artifact/MQmszXFQAGGC3rA82yLCcF). It's private unless its owner shares it.

This file is the main copy. When files are added, removed or change jobs, update this file in the same commit, then update the whiteboard to match.
