const icons = {
  save: "M6 3h12v18l-6-4-6 4z",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2l-2 2v1m0 3h.01",
  profit: "M3 20V4m0 16h18M6 14l5-5 4 3 6-7m-5 0h5v5",
  tax: "M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 3h6m-6 5h3",
  tag: "M3 3h9l10 10-9 9L3 12zM8 8h.1",
  truck:
    "M2 17V5h13v12H9m6-9h4l3 5v4h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0",
  percent:
    "M5 19 19 5M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0m10 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  reset: "M3 4v6h6M3 10a9 9 0 1 1 2 8",
  box: "M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4",
  download: "M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6",
  shield: "M12 2 3 6v6q1 7 9 10 8-3 9-10V6zM8 12l3 3 5-6",
  close: "M5 5l14 14M5 19 19 5",
};
const icon = (k) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="' +
  icons[k] +
  '"/></svg>';
const money = (n) =>
    "₹" +
    n.toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }),
  pct = (n) => n.toFixed(2) + "%",
  kg = (n) => +n.toFixed(4) + " kg";
function saveReport(rows, name) {
  const csv = rows
    .map((row) =>
      row.map((val) => '"' + String(val).replaceAll('"', '""') + '"').join(","),
    )
    .join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "SellerKit-" + name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function downloadOps(blob, name) {
  let a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "SellerKit-" + name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const routes = {
  c5: "amazon-profit.html",
  c6: "flipkart-profit.html",
  c7: "meesho-profit.html",
  p1: "compare-marketplaces.html",
  p2: "returns-rto.html",
  p3: "bulk-sku-profit.html",
  c0: "profit-calculator.html",
  c1: "gst-calculator.html",
  c2: "selling-price.html",
  c3: "shipping-calculator.html",
  c4: "discount-calculator.html",
  d0: "gst-invoice.html",
  d1: "bulk-barcodes.html",
  d2: "sku-generator.html",
  d3: "shipping-label.html",
  o0: "inventory.html",
  o1: "orders.html",
  o2: "low-stock.html",
  o3: "daily-reports.html",
  g0: "ean-generator.html",
  g1: "isbn-generator.html",
  g2: "asin-generator.html",
  g3: "imei-generator.html",
  g4: "random-number.html",
  g5: "fixed-length-number.html",
  g6: "decimal-number.html",
  g7: "prime-number.html",
  g8: "pin-generator.html",
  g9: "wps-number.html",
  g10: "address-generator.html",
  g11: "city-address.html",
  g12: "coin-address.html",
  g13: "ip-generator.html",
  g14: "my-ip.html",
  g15: "mac-generator.html",
  g16: "mac-vendor.html",
  g17: "date-generator.html",
  g18: "date-time-generator.html",
  g19: "time-generator.html",
  g20: "hex-generator.html",
  g21: "secret-key.html",
  g22: "password-generator.html",
  g23: "htpasswd-generator.html",
  g24: "base64-generator.html",
  g25: "bytes-generator.html",
  g26: "hash-generator.html",
  g27: "uuid-generator.html",
};
const todayIN = () =>
  new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Kolkata" });
export {
  money,
  pct,
  kg,
  icons,
  icon,
  saveReport,
  downloadOps,
  routes,
  todayIN,
};
