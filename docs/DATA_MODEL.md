# Data Model

The following models document the intended shape of data passed through the workflow. They are representative, not strict API contracts.

## Feature object

```json
{
  "symbol": "ETHCAD",
  "timeframe": "15m",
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

## Analyst result

```json
{
  "analyst": "candlestick",
  "bias": "NEUTRAL",
  "confidence": 0.30,
  "summary": "Weak directional conviction; wait for confirmation.",
  "evidence": [
    "Price is near recent short-term average",
    "Momentum is soft",
    "No strong confirmed reversal structure"
  ]
}
```

## Decision

```json
{
  "action": "HOLD",
  "confidence": 0.62,
  "qtyETH": 0,
  "currentPriceCAD": 4181.25,
  "reason": "No sufficiently strong entry signal while portfolio is flat."
}
```

## Paper state

```json
{
  "cashCAD": 10000,
  "positionETH": 0,
  "entryPrice": null,
  "lastPrice": 4181.25
}
```

## Trade/event log row

```json
{
  "timestamp": "2026-08-24T17:00:00-04:00",
  "symbol": "ETHCAD",
  "price": 4181.25,
  "rsi14": 34.2,
  "sma5": 4201.1,
  "sma20": 4237.6,
  "position": "FLAT",
  "action": "HOLD",
  "confidence": 0.62,
  "cashCAD": 10000,
  "positionETH": 0,
  "entryPrice": null,
  "strategy": "ai-assisted",
  "reason": "No sufficiently strong entry signal while portfolio is flat."
}
```
