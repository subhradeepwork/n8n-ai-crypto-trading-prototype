# Architecture

## System objective

The prototype orchestrates a repeatable ETH/CAD market-analysis and paper-trading loop in n8n.

The architectural principle is to keep **calculation, interpretation, decisioning, execution simulation, and reporting** as separate concerns.

## Data flow

```mermaid
sequenceDiagram
    participant X as NDAX / Market Data
    participant N as n8n
    participant Q as Feature Builder
    participant A as AI Analyst
    participant D as Decision Engine
    participant P as Paper Portfolio
    participant S as Google Sheets
    participant T as Telegram

    N->>X: Request ETH/CAD market data
    X-->>N: Candles / current market data
    N->>Q: Normalize + calculate features
    Q-->>N: RSI, SMA, momentum, returns
    N->>A: Candles + feature context
    A-->>N: Bias, confidence, reasoning
    N->>D: Quant + AI evidence + state
    D-->>N: BUY / SELL / HOLD
    N->>P: Apply simulated action
    P-->>N: Updated paper state
    N->>S: Append audit/log row
    N->>T: Send readable report
```

## Components

### 1. Market-data ingestion

Responsibilities:

- retrieve ETH/CAD market data
- normalize timestamps and numeric values
- maintain consistent candle ordering
- reject obviously malformed responses

### 2. Feature builder

Deterministic calculations belong here.

Representative fields:

- last close
- previous close
- 1 / 5 / 10-candle change
- SMA 5
- SMA 20
- RSI 14
- portfolio state

This separation prevents the LLM from inventing numerical indicators.

### 3. AI candlestick analyst

Responsibilities:

- interpret candle behavior
- identify directional bias
- explain market context
- report confidence
- describe invalidation / uncertainty

The analyst should consume computed features rather than recalculate them conversationally.

### 4. Decision engine

Inputs:

- deterministic evidence
- AI interpretation
- portfolio position
- risk constraints

Output:

- action
- quantity
- confidence
- reason

### 5. Paper portfolio

State variables include:

- `cashCAD`
- `positionETH`
- `entryPrice`
- `lastPrice`

The paper portfolio is intentionally separate from market analysis.

### 6. Logging

Every decision should become an auditable event.

This is required for:

- debugging
- replay
- backtesting comparison
- performance analytics
- avoiding hindsight bias

### 7. Notification layer

Telegram provides a concise operational view without needing to open n8n for every run.

## Future multi-agent layer

The architecture is designed to support additional specialist inputs:

```mermaid
flowchart LR
    A[Feature Builder] --> Q[Quant Analyst]
    A --> C[Candlestick Analyst]
    A --> P[Chart Pattern Analyst]
    A --> R[Risk / Regime Analyst]
    N[News / Sentiment Data] --> S[Sentiment Analyst]

    Q --> D[Decision Engine]
    C --> D
    P --> D
    R --> D
    S --> D
```

These agents are an extension point, not a claim that every specialist is already implemented.

## Live-trading boundary

No public showcase should imply that paper execution equals production execution.

A live architecture would require additional controls such as:

- authenticated order adapter
- maximum-order checks
- idempotency
- position reconciliation
- exchange-balance validation
- retry policy
- duplicate-order protection
- kill switch
- monitoring
- audit logging
- failure alerts
