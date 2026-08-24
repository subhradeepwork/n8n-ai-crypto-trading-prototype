/**
 * Reference feature-builder logic for the public showcase.
 *
 * This is intentionally framework-light and does not pretend to be the exact
 * exported n8n Code node. Use the real sanitized workflow export as source of truth.
 */

function mean(values) {
  if (!values.length) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function sma(closes, period) {
  if (closes.length < period) return null;
  return mean(closes.slice(-period));
}

function percentChange(from, to) {
  if (from === null || from === undefined || from === 0) return null;
  return ((to - from) / from) * 100;
}

function rsi(closes, period = 14) {
  if (closes.length <= period) return null;

  const recent = closes.slice(-(period + 1));
  let gains = 0;
  let losses = 0;

  for (let i = 1; i < recent.length; i += 1) {
    const delta = recent[i] - recent[i - 1];
    if (delta > 0) gains += delta;
    if (delta < 0) losses += Math.abs(delta);
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;

  if (avgLoss === 0) return 100;

  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

function buildFeatures(candles, paperState) {
  const closes = candles.map(c => Number(c.close));
  const lastClose = closes.at(-1);
  const prevClose = closes.at(-2) ?? null;

  const close5Ago = closes.length >= 6 ? closes.at(-6) : null;
  const close10Ago = closes.length >= 11 ? closes.at(-11) : null;

  return {
    symbol: "ETHCAD",
    lastClose,
    prevClose,
    changePct_1: percentChange(prevClose, lastClose),
    changePct_5: percentChange(close5Ago, lastClose),
    changePct_10: percentChange(close10Ago, lastClose),
    sma5: sma(closes, 5),
    sma20: sma(closes, 20),
    rsi14: rsi(closes, 14),
    positionETH: paperState.positionETH,
    cashCAD: paperState.cashCAD,
    entryPrice: paperState.entryPrice,
  };
}

module.exports = {
  mean,
  sma,
  percentChange,
  rsi,
  buildFeatures,
};
