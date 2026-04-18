import { parseExcel } from "./utils/excelParser.js";

document.getElementById("calculateBtn").addEventListener("click", () => {
  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  if (!file) {
    alert("Please upload a file");
    return;
  }

  parseExcel(file, (data) => {
    console.log("DATA:", data); // debug

    let resultHTML = "";
    let buyQueue = [];
    let totalLoss = 0;

    data.forEach((row, index) => {
      const rawType = row["Transaction Type"] || "";
      const type = rawType.toString().toLowerCase();

      const price = parseFloat(row["Price per share"]) || 0;
      const qty = parseFloat(row["Purchases"]) || parseFloat(row["Sales"]) || 0;

      let rowLoss = "-";

      // ❌ Skip non-trading rows
      if (type.includes("beginning") || type.includes("end")) {
        return;
      }

      // ✅ BUY
      if (type.includes("purchase") || type.includes("buy")) {
        buyQueue.push({ price, qty });
      }

      // ✅ SELL
      if (type.includes("sale") || type.includes("sell")) {
        let sellQty = qty;
        let loss = 0;

        while (sellQty > 0 && buyQueue.length > 0) {
          let buy = buyQueue[0];

          let matchedQty = Math.min(buy.qty, sellQty);

          let lossPerShare = Math.max(0, buy.price - price);

          loss += lossPerShare * matchedQty;

          buy.qty -= matchedQty;
          sellQty -= matchedQty;

          if (buy.qty === 0) {
            buyQueue.shift();
          }
        }

        rowLoss = loss.toFixed(2);
        totalLoss += loss;
      }

      resultHTML += `
        <tr>
          <td>${index + 1}</td>
          <td>${rawType}</td>
          <td>${price}</td>
          <td>${qty}</td>
          <td>${rowLoss}</td>
        </tr>
      `;
    });

    document.getElementById("resultBody").innerHTML = resultHTML;
    document.getElementById("totalLoss").innerText = totalLoss.toFixed(2);
  });
});
