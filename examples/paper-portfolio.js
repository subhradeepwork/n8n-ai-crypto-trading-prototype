/**
 * Simplified paper-portfolio reference.
 *
 * This is for explaining state transitions in the public repository.
 * The actual n8n workflow export should remain the source of truth.
 */

function createInitialState(startingCashCAD = 10000) {
  return {
    cashCAD: startingCashCAD,
    positionETH: 0,
    entryPrice: null,
    lastPrice: null,
  };
}

function getPositionLabel(state) {
  return state.positionETH > 0 ? "LONG" : "FLAT";
}

function applyPaperDecision(state, decision, currentPriceCAD) {
  const next = { ...state, lastPrice: currentPriceCAD };

  if (decision.action === "BUY") {
    const spendCAD = Number(decision.spendCAD || 0);

    if (spendCAD <= 0 || spendCAD > next.cashCAD) {
      throw new Error("Invalid paper BUY allocation.");
    }

    const qtyETH = spendCAD / currentPriceCAD;
    next.cashCAD -= spendCAD;
    next.positionETH += qtyETH;
    next.entryPrice = currentPriceCAD;
  }

  if (decision.action === "SELL") {
    const qtyETH = Number(decision.qtyETH || next.positionETH);

    if (qtyETH <= 0 || qtyETH > next.positionETH) {
      throw new Error("Invalid paper SELL quantity.");
    }

    next.cashCAD += qtyETH * currentPriceCAD;
    next.positionETH -= qtyETH;

    if (next.positionETH === 0) {
      next.entryPrice = null;
    }
  }

  return next;
}

module.exports = {
  createInitialState,
  getPositionLabel,
  applyPaperDecision,
};
