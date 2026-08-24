# System Status

This file separates implemented prototype components from planned extensions.

| Component | Status | Notes |
|---|---|---|
| ETH/CAD market-data ingestion | Prototype implemented | NDAX-oriented workflow |
| Candle normalization | Prototype implemented | Used by downstream analysis |
| Feature builder | Prototype implemented | Price change, SMA, RSI-style features |
| Persistent paper state | Prototype implemented | Tracks CAD, ETH, entry price |
| Position-aware decision logic | Prototype implemented | Distinguishes FLAT vs LONG |
| BUY / SELL / HOLD output | Prototype implemented | Paper-trading decision |
| Candlestick AI analyst | Prototype implemented | Bias/confidence/reasoning |
| Google Sheets logging | Prototype implemented | Audit/event history |
| Telegram reporting | Prototype implemented | Human-facing report |
| AI vs deterministic state separation | Prototype implemented | Supports comparison direction |
| Chart-pattern specialist | Partial / planned | Architecture discussed |
| Sentiment/news specialist | Planned | Not represented as finished |
| Risk/regime specialist | Planned | Not represented as finished |
| Historical replay | Planned | Highest-priority next milestone |
| Performance analytics | Planned | Requires backtest output |
| Live order execution | Not part of prototype | Should require separate safety work |

## Public positioning

Recommended description:

> An n8n-based AI-assisted ETH/CAD market-analysis and paper-trading prototype designed to make model decisions observable, stateful, and testable.

Avoid descriptions such as:

- "profitable AI bot"
- "guaranteed trading system"
- "fully autonomous live trader"
- "production-ready algorithm"

until evidence actually supports those claims.
