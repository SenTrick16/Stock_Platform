import { io } from "socket.io-client";

export const API_BASE =
  process.env.REACT_APP_API_URL || "https://stock-platform-166c.onrender.com";

// Single shared Socket.IO client instance for the dashboard
export const socket = io(API_BASE);

/** Merge a symbol-keyed priceUpdate map into watchlist items. */
export function mergeWatchlistPrices(stocks, priceMap) {
  if (!priceMap) return stocks;
  return stocks.map((stock) => {
    const live = priceMap[stock.name];
    if (!live || live.price == null) return stock;

    const change = Number(live.change);
    const hasChange = !Number.isNaN(change);
    return {
      ...stock,
      price: Number(Number(live.price).toFixed(2)),
      percent: hasChange
        ? `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`
        : stock.percent,
      isDown: hasChange ? change < 0 : stock.isDown,
    };
  });
}

/** Merge a symbol-keyed priceUpdate map into holding records. */
export function mergeHoldingPrices(holdings, priceMap) {
  if (!priceMap) return holdings;
  return holdings.map((stock) => {
    const live = priceMap[stock.name];
    if (!live || live.price == null) return stock;

    const newPrice = Number(Number(live.price).toFixed(2));
    const avg = Number(stock.avg) || 0;
    const change = Number(live.change);
    const hasChange = !Number.isNaN(change);
    const netPct = avg > 0 ? ((newPrice - avg) / avg) * 100 : null;

    return {
      ...stock,
      price: newPrice,
      net:
        netPct !== null
          ? `${netPct >= 0 ? "+" : ""}${netPct.toFixed(2)}%`
          : stock.net,
      day: hasChange
        ? `${change >= 0 ? "+" : ""}${change.toFixed(2)}%`
        : stock.day,
      isLoss: hasChange ? change < 0 : stock.isLoss,
    };
  });
}
