# Import and Configure the Showcase Workflow

Workflow file:

```text
workflows/exports/ethcad-ai-paper-trader-showcase.json
```

## 1. Import

In n8n, import the JSON workflow file.

The workflow is intentionally **inactive** after import.

## 2. Zero-credential demo

The default configuration is:

```js
marketMode: "DEMO"
useAI: false
enableGoogleSheets: false
enableTelegram: false
```

Run **Manual Showcase Trigger**.

This path generates deterministic synthetic ETH/CAD candles, builds indicators, runs the local showcase analyst, applies BUY/SELL/HOLD risk logic, simulates the paper portfolio, and returns a final report.

## 3. Enable the OpenAI analyst

Edit **Project Config**:

```js
useAI: true
```

Create an n8n **HTTP Header Auth** credential:

```text
Header name: Authorization
Header value: Bearer YOUR_OPENAI_API_KEY
```

Attach it to **OpenAI Candlestick Analyst**.

The workflow calls:

```text
POST https://api.openai.com/v1/responses
```

The model is configured in **Project Config**.

## 4. Enable NDAX market data

Edit **Project Config**:

```js
marketMode: "NDAX"
```

Set:

```js
ndax.securityId
ndax.periodicity
```

The included adapter targets NDAX's documented REST historical-bars endpoint:

```text
/api/v1/historical-bars/:security_id
```

If your NDAX account/API access requires additional authentication, add it to **NDAX Historical Bars**.

## 5. Enable Google Sheets

Create a sheet named:

```text
trade_log
```

Use these column headers:

```text
timestamp
source
symbol
timeframe
priceCAD
rsi14
sma5
sma20
macd
atr14
analystType
bias
confidence
action
trigger
tradeExecuted
tradeQtyETH
feeCAD
cashCAD
positionETH
entryPrice
equityCAD
realizedPnlCAD
totalFeesCAD
reason
```

Then:

1. Add Google Sheets OAuth credentials to **Append Trade Log to Google Sheets**.
2. Replace `REPLACE_WITH_GOOGLE_SHEET_ID`.
3. Set `enableGoogleSheets: true` in **Project Config**.

## 6. Enable Telegram

1. Add Telegram credentials to **Send Telegram Report**.
2. Replace `REPLACE_WITH_TELEGRAM_CHAT_ID`.
3. Set `enableTelegram: true`.

The node explicitly sets **Append n8n Attribution = false**.

## 7. Scheduled execution

After verifying the workflow manually, activate the workflow to use the included 15-minute schedule trigger.

For production-like paper trading, use:

```js
marketMode: "NDAX"
```

and verify all integrations before activation.

## Paper-state note

The paper portfolio uses n8n workflow static data.

For reliable persistence across runs, test with normal triggered/active executions. Depending on n8n version/execution mode, manual editor executions may not persist workflow static data the same way production executions do.

## Safety boundary

This workflow contains **no live order-placement node**. BUY/SELL are paper decisions only.
