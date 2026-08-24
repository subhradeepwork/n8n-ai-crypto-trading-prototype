# AI-Assisted ETH/CAD Trading Prototype in n8n

> A portfolio-ready research and paper-trading prototype that combines exchange market data, deterministic technical features, AI market interpretation, stateful portfolio simulation, logging, and Telegram reporting.

## Project status

**Prototype / paper trading. Not a proven profitable trading system. Not configured for autonomous live trading.**

This repository showcases an end-to-end automation architecture built in **n8n** for researching ETH/CAD trading signals using NDAX market data.

### Implemented in the prototype

- NDAX-oriented ETH/CAD market-data ingestion
- Technical feature construction
- RSI, moving-average, momentum, and price-change features
- Candlestick-oriented AI analysis
- BUY / SELL / HOLD decision flow
- Persistent paper-portfolio state
- Position-aware logic (`FLAT` vs `LONG`)
- Google Sheets trade/event logging
- Telegram analysis notifications
- Separation between deterministic and AI-assisted paper state
- Initial design for historical backtesting

### Included workflow export

The repository now includes an importable showcase workflow:

```text
workflows/exports/ethcad-ai-paper-trader-showcase.json
```

Its safe default path runs without external credentials using deterministic synthetic ETH/CAD candles and a local analysis fallback. The same canvas contains configurable NDAX, OpenAI, Google Sheets, and Telegram integration paths.

See [`workflows/SETUP.md`](workflows/SETUP.md).

### Designed / planned next

- Full multi-agent analyst ensemble
- Market-news / sentiment specialist
- Risk and market-regime specialist
- Robust historical replay engine
- Transaction-fee and slippage modeling
- Performance analytics dashboard
- Walk-forward / out-of-sample validation
- Live-order execution only after safety and validation gates

---

## Why this project exists

A common mistake in AI trading projects is asking an LLM to look at a price and simply answer "BUY" or "SELL."

This prototype instead separates the system into layers:

1. **Market data** provides the raw evidence.
2. **Deterministic feature code** calculates indicators consistently.
3. **AI specialists** interpret market structure and candle context.
4. **Decision logic** combines the available evidence.
5. **Paper trading** simulates portfolio actions without risking capital.
6. **Logging and alerts** make every run observable and auditable.

The goal is not to claim that AI automatically creates trading alpha. The goal is to build a system that can be **tested, measured, improved, and demonstrated**.

---

## Architecture

```mermaid
flowchart TD
    A[NDAX ETH/CAD Market Data] --> B[Normalize Candles]
    B --> C[Build Features]

    C --> D[Quantitative Signals]
    C --> E[Candlestick AI Analyst]

    D --> F[Decision Engine]
    E --> F

    F --> G{Current Position}
    G -->|FLAT| H[Buy / Hold Logic]
    G -->|LONG| I[Sell / Hold Logic]

    H --> J[Paper Portfolio State]
    I --> J

    J --> K[Google Sheets Log]
    J --> L[Telegram Report]

    C -. future .-> M[Chart Pattern Analyst]
    C -. future .-> N[Sentiment / News Analyst]
    C -. future .-> O[Risk / Regime Analyst]

    M -.-> F
    N -.-> F
    O -.-> F
```

---

## Example feature snapshot

A typical normalized feature object contains fields such as:

```json
{
  "symbol": "ETHCAD",
  "lastClose": 4280.99,
  "prevClose": 4291.25,
  "changePct_1": -0.24,
  "changePct_5": -0.54,
  "changePct_10": -1.13,
  "sma5": 4296.13,
  "sma20": 4296.05,
  "rsi14": 30.16,
  "positionETH": 0,
  "cashCAD": 10000,
  "entryPrice": null
}
```

Values above are illustrative of the prototype data shape.

---

## Paper-trading state

The prototype keeps portfolio state between n8n executions.

```json
{
  "positionETH": 0,
  "cashCAD": 10000,
  "entryPrice": null,
  "lastPrice": null
}
```

This makes the workflow position-aware. A strategy cannot repeatedly "buy" as though it were starting from an empty portfolio on every run.

---

## Decision model

The prototype supports three actions:

- `BUY`
- `SELL`
- `HOLD`

The decision layer can consider:

- current ETH/CAD price
- recent momentum
- RSI
- short/long moving averages
- current portfolio state
- AI candlestick interpretation
- risk constraints

An example paper-trade event may look like:

```json
{
  "currentPriceCAD": 4181.25,
  "action": "HOLD",
  "qtyETH": 0,
  "reason": "Waiting for a higher-quality entry while the portfolio is flat."
}
```

---

## AI analyst concept

The candlestick analyst is intended to reason about **context**, not just identify one isolated candle.

Examples of evidence it may consider:

- candle body/wick structure
- engulfing or rejection behavior
- support and resistance interaction
- continuation vs reversal context
- consolidation
- breakout / failed breakout
- higher highs / lower lows
- short-term directional bias
- confidence and invalidation conditions

The AI layer does **not** replace deterministic calculations such as RSI or moving averages.

---

## Observability

### Google Sheets

The workflow is designed to log fields such as:

| Field | Purpose |
|---|---|
| timestamp | When the workflow ran |
| symbol | Market being analyzed |
| price | Current/reference price |
| indicators | Deterministic evidence |
| position | Current portfolio state |
| action | BUY / SELL / HOLD |
| confidence | Decision confidence |
| cashCAD | Simulated available cash |
| positionETH | Simulated ETH holdings |
| entryPrice | Current simulated entry |
| reason | Human-readable explanation |
| strategy | Baseline or AI-assisted |

### Telegram

Telegram is used as the human-facing notification layer for concise market-analysis and paper-trade reports.

---

## Repository structure

```text
.
├── README.md
├── .env.example
├── .gitignore
├── DISCLAIMER.md
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── DEMO_SCRIPT.md
│   ├── ROADMAP.md
│   ├── SHOWCASE_CHECKLIST.md
│   └── SYSTEM_STATUS.md
├── examples/
│   ├── build-features.js
│   └── paper-portfolio.js
├── samples/
│   └── trade-log.sample.csv
├── screenshots/
│   └── README.md
└── workflows/
    ├── README.md
    ├── manifest.example.json
    └── exports/
        └── README.md
```

---

## Local / n8n setup concept

This repository intentionally does **not** contain credentials.

1. Run or access an n8n instance.
2. Configure exchange/API access required for market-data retrieval.
3. Configure the AI model credential used by the analyst node.
4. Configure Google Sheets credentials.
5. Configure a Telegram bot/chat.
6. Import `workflows/exports/ethcad-ai-paper-trader-showcase.json`.
7. Run the default DEMO path first; it needs no external credentials.
8. Follow `workflows/SETUP.md` to enable NDAX, OpenAI, Sheets, and Telegram.
9. Keep the workflow in paper-trading mode and verify logs/state before activation.

See `.env.example` for the configuration names used by this showcase.

---

## Backtesting target

Before any claim of trading performance, the system should be evaluated on historical data with realistic assumptions.

Important metrics include:

- total return
- number of trades
- win rate
- average win
- average loss
- expectancy
- profit factor
- maximum drawdown
- Sharpe ratio
- exposure
- fees
- slippage
- equity curve
- out-of-sample performance

The intended validation question is:

> Does this decision architecture produce a repeatable edge after realistic trading costs?

---

## Demo

A strong portfolio demo is approximately 3–5 minutes:

1. Show the n8n workflow.
2. Trigger one ETH/CAD analysis.
3. Show the calculated indicators.
4. Show the AI candlestick interpretation.
5. Show BUY / SELL / HOLD output.
6. Show paper portfolio state before and after.
7. Show the new Google Sheets row.
8. Show the Telegram report.
9. Explain that historical validation is the next engineering phase.

A detailed script is in [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md).

---

## Security

Never commit:

- exchange credentials
- API keys
- OAuth secrets
- Telegram bot tokens
- Google service-account JSON
- webhook secrets
- personally identifying trade/account data

Use `.env.example` only as a template.

---

## Disclaimer

This project is an educational and engineering prototype. It is not financial advice and does not claim profitable performance.

See [`DISCLAIMER.md`](DISCLAIMER.md).

---

## Next milestone

The highest-value next step is to run a historical replay/backtest that compares:

1. a deterministic baseline strategy, and
2. the AI-assisted strategy,

under the same fees, slippage, and market data.

That turns the showcase from "AI automation that can trade on paper" into an **evaluated trading-system research project**.
