export function calculateTotalLoss(data) {
  let buyQueue = [];
  let totalLoss = 0;

  data.forEach((row) => {
    const type = row["Transaction Type"];
    const price = parseFloat(row["Price per share"]);
    const qty = parseFloat(row["Purchases"] || row["Sales"]) || 0;

    if (type === "Buy") {
      buyQueue.push({ price, qty });
    }

    if (type === "Sell") {
      let sellQty = qty;

      while (sellQty > 0 && buyQueue.length > 0) {
        let buy = buyQueue[0];

        let matchedQty = Math.min(buy.qty, sellQty);

        let lossPerShare = Math.max(0, buy.price - price);

        totalLoss += lossPerShare * matchedQty;

        buy.qty -= matchedQty;
        sellQty -= matchedQty;

        if (buy.qty === 0) {
          buyQueue.shift();
        }
      }
    }
  });

  return totalLoss;
}
