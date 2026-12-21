import { money, todayIN } from "./common.js";
import { sheet, ensure, number } from "./paper.js";
const field = (label, id, value = "", max = 75, type = "text") => ({
  label,
  id,
  value,
  max,
  type,
});
const area = (label, id, value = "", max = 180) =>
  field(label, id, value, max, "textarea");
const choice = (label, id, items) => ({
  label,
  id,
  options: items.split("|"),
  value: items.split("|")[0],
});
export function documentFields(kind) {
  const day = todayIN();
  const templates = [
    () => [
      field("Invoice number", "no", "INV-001", 16),
      field("Invoice date", "date", day, 10, "date"),
      field("Supplier name", "seller", "", 55),
      field("Supplier GSTIN", "gstin", "", 15),
      area("Supplier address with state and PIN", "from"),
      field("Buyer name", "buyer", "", 55),
      field("Buyer GSTIN if registered", "buyerid", "", 15),
      area("Billing address with state, code and PIN", "bill"),
      area("Delivery address if different", "to"),
      field("Place of supply • state name", "state", "", 40),
      field("Supply state code", "pos", "", 2),
      choice("Local tax type", "local", "SGST|UTGST"),
      field("Authorised signatory", "sign", "", 40),
      area(
        "Items • description, HSN/SAC, quantity, unit, price before tax, GST %",
        "rows",
        "Cotton shirt,6105,2,PCS,500,5",
        12000,
      ),
    ],
    () => [
      choice("Barcode type", "format", "Code 128|EAN-13|EAN-8"),
      field("Copies per code", "copies", "1", 3),
      area(
        "One code per line • optional comma and product name",
        "data",
        "SKU-BLUE-M,Blue shirt\nSKU-RED-S,Red shirt",
        30000,
      ),
    ],
    () => [
      field("Brand prefix", "brand", "IND", 8),
      field("Product", "product", "TEE", 10),
      area("Colours • comma separated", "colours", "Blue,Black,Red", 300),
      area("Sizes • comma separated", "sizes", "S,M,L,XL", 300),
      choice("Separator", "sep", "Hyphen|Underscore|None"),
      field("Starting number", "start", "1", 6),
    ],
    () => [
      field("Order ID", "order", "", 24),
      field("Tracking ID / AWB", "awb", "", 26),
      field("Courier", "courier", "", 30),
      field("Weight in grams", "grams", "500", 6),
      choice("Payment", "pay", "Prepaid|Cash on delivery"),
      field("COD amount (₹)", "cod", "0", 9),
      field("Recipient", "name", "", 45),
      field("Phone", "phone", "", 16),
      area("Delivery address with city and state", "dest", "", 155),
      field("Destination PIN", "pin", "", 6),
      field("Parcel contents", "contents", "", 38),
      area("Return name, address, PIN and phone", "back", "", 170),
    ],
  ];

  return templates[kind]();
}
export const hints = [
  "For ordinary domestic taxable sales without reverse charge or cess. Use a unique invoice number and net unit prices. Separate items with new lines. This tool does not issue an IRN, verify GST registration or digitally sign invoices.",
  "Print at actual size on plain A4, 20 labels per page. Use assigned EANs with their check digit. Code 128 accepts up to 20 printable ASCII characters. Limit 200 labels.",
  "Creates every colour and size combination with a sequence number. Use letters and digits for each part. Up to 200 variants. Check against your catalogue before use.",
  "Use an existing tracking ID. This 4 × 6 inch label does not book a shipment or replace a mandatory courier-issued label.",
];

export function drawDocument(kind, fields, values) {
  const sheets = [],
    codes = [];
  const val = (id) => values[id].trim(),
    sel = (id) => fields.find((f) => f.id === id).options.indexOf(val(id));
  for (const { id, label } of fields)
    if (!["buyerid", "to"].includes(id) && !(id === "cod" && !sel("pay")))
      ensure(val(id), "Complete " + label + " to preview your document.");
  function invoice() {
    const gst = val("gstin").toUpperCase(),
      buyerid = val("buyerid").toUpperCase(),
      valid = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9]$/;
    ensure(
      /^[a-zA-Z0-9/-]{1,16}$/.test(val("no")),
      "Enter an invoice number of up to 16 letters, digits, hyphens or slashes.",
    );
    ensure(
      valid.test(gst) && (!buyerid || valid.test(buyerid)),
      "Check the 15-character supplier and buyer GSTIN formats.",
    );
    ensure(
      /^\d{2}$/.test(val("pos")) && +val("pos") > 0,
      "Enter a two-digit place of supply code.",
    );
    let local = gst.slice(0, 2) === val("pos"),
      tax2 = val("local"),
      items = val("rows")
        .split(/\r?\n/)
        .filter((x) => x.trim()),
      base = 0,
      a = 0,
      b = 0;
    ensure(items.length && items.length <= 100, "Enter 1 to 100 items.");
    const rows = items.map((row, i) => {
      let [name, hsn, q, u, price, rate, ...rest] = row
        .split(/[,\t]/)
        .map((s) => s.trim());
      ensure(
        !rest.length &&
          name &&
          name.length <= 35 &&
          /^\d{4,8}$/.test(hsn) &&
          u &&
          u.length <= 7 &&
          rate,
        "Check item " +
          (i + 1) +
          " • use six columns, a description up to 35 characters and a 4–8 digit HSN/SAC.",
      );
      const amount = Math.round(number(q, 10000) * number(price) * 100);
      ensure(+q > 0, "Quantity must be positive.");
      const part = Math.round(
        (amount * number(rate, 100)) / (local ? 200 : 100),
      );
      base += amount;
      a += part;
      if (local) b += part;
      return [
        name,
        hsn,
        q + " " + u,
        money(+price),
        money(amount / 100),
        local ? +rate / 2 + "% each" : rate + "%",
        money(part / 100),
        money((amount + part * (local ? 2 : 1)) / 100),
      ];
    });
    for (let start = 0; start < rows.length; start += 12) {
      const { c, text, line, wrap, blue } = sheet();
      text("TAX INVOICE", 80, 120, 57, true, 800, "left", blue);
      text(val("no"), 1574, 110, 40, true, 650, "right");
      text(
        val("date").split("-").reverse().join("/"),
        1574,
        160,
        28,
        false,
        600,
        "right",
      );
      line(80, 195, 1494);
      ["Supplier", "Bill to"].forEach((title, j) => {
        let x = 80 + j * 765;
        text(title.toUpperCase(), x, 255, 25, true, 700, "left", blue);
        text(val(j ? "buyer" : "seller"), x, 307, 34, true, 700);
        text(
          "GSTIN  " + (j ? buyerid || "Unregistered" : gst),
          x,
          355,
          28,
          true,
          705,
        );
        wrap(val(j ? "bill" : "from"), x, 402, 700, 5, 27);
      });
      line(80, 598, 1494);
      text(
        "Place of supply   " + val("state") + " (" + val("pos") + ")",
        80,
        653,
        29,
        true,
        1000,
      );
      text("Reverse charge   No", 1574, 653, 28, false, 470, "right");
      wrap(
        "Ship to   " + (val("to") || "Same as billing address"),
        80,
        707,
        1490,
        3,
        27,
      );
      const headers = [
        "Item",
        "HSN/SAC",
        "Qty",
        "Unit price",
        "Taxable",
        local ? "Rate" : "IGST %",
        local ? "Each tax" : "IGST",
        "Total",
      ];
      function tableRow(arr, y, bold) {
        let x = 80;
        arr.forEach((v, j) => {
          let w = [336, 140, 154, 185, 195, 118, 167, 199][j];
          text(
            v,
            j < 2 ? x : x + w - 8,
            y,
            bold ? 24 : 25,
            bold,
            w - 15,
            j < 2 ? "left" : "right",
            bold ? blue : undefined,
          );
          x += w;
        });
      }
      tableRow(headers, 858, true);
      line(80, 880, 1494);
      rows.slice(start, start + 12).forEach((r, j) => {
        tableRow(r, 930 + 65 * j, false);
        line(80, 950 + 65 * j, 1494);
      });
      if (local)
        text(
          "The rate and tax amount shown per item apply separately to CGST and " +
            tax2 +
            ".",
          80,
          1740,
          25,
          false,
          1494,
        );
      if (start + 12 >= rows.length) {
        [
          ["Taxable value", base],
          [local ? "CGST" : "IGST", a],
          ...(local ? [[tax2, b]] : []),
          ["Invoice total", base + a + b],
        ].forEach(([l, n], j) => {
          let y = 1820 + j * 63;
          text(l, 810, y, 32, true, 330);
          text(money(n / 100), 1574, y, 33, true, 470, "right");
        });
        text("Authorised signatory", 80, 2010, 26);
        line(80, 2140, 600);
        text(val("sign"), 80, 2185, 28, true, 640);
      } else text("Continued on next page", 80, 1840, 30, true);
      text(
        "Page " + (start / 12 + 1) + " of " + Math.ceil(rows.length / 12),
        1574,
        2250,
        25,
        false,
        500,
        "right",
      );
      sheets.push(c);
    }
  }
  function barPages() {
    let fmt = ["CODE128", "EAN13", "EAN8"][sel("format")],
      copies = number(val("copies"), 200),
      entries = val("data")
        .split(/\r?\n/)
        .filter((l) => l.trim()),
      pg;
    ensure(
      copies > 0 && Number.isInteger(copies) && entries.length * copies <= 200,
      "Enter 1–200 labels in total.",
    );
    entries.forEach((l, j) => {
      const [code, ...rest] = l.trim().split(","),
        name = rest.join(",");
      ensure(
        fmt === "CODE128"
          ? /^[ -~]{1,20}$/.test(code)
          : new RegExp("^[0-9]{" + (fmt === "EAN13" ? 13 : 8) + "}$").test(
              code,
            ),
        "Check the barcode length and format on line " + (j + 1),
      );
      for (let k = 0; k < copies; k++) {
        let n = (j * copies + k) % 20;
        if (!n) {
          pg = sheet();
          sheets.push(pg.c);
        }
        let x = 50 + 777 * (n % 2),
          y = 60 + 222 * Math.floor(n / 2);
        pg.text(name, x + 388, y + 33, 25, true, 705, "center");
        pg.bars(code, fmt, x, y + 48, 776, 112);
        pg.text(code, x + 388, y + 195, 28, false, 700, "center");
        pg.line(x + 30, y + 220, 715);
      }
    });
  }
  function skuPages() {
    let parts = (id) =>
        val(id)
          .toUpperCase()
          .split(",")
          .map((x) => x.trim()),
      sep = ["-", "_", ""][sel("sep")],
      n = number(val("start"), 999999);
    ensure(Number.isInteger(n), "Use a whole starting number.");
    let sizes = parts("sizes"),
      colors = parts("colours");
    for (let list of [sizes, colors]) {
      ensure(
        list.every((s) => /^[A-Z0-9]{1,10}$/.test(s)) &&
          new Set(list).size === list.length,
        "Use distinct alphanumeric variants of 1–10 characters.",
      );
    }
    ensure(colors.length * sizes.length <= 200, "Use up to 200 combinations.");
    for (let color of colors)
      for (let size of sizes) {
        let input = [
          val("brand"),
          val("product"),
          color,
          size,
          String(n++).padStart(3, "0"),
        ];
        ensure(
          input.every((t) => /^[A-Za-z0-9]+$/.test(t)),
          "Use letters and digits only.",
        );
        codes.push([input.join(sep).toUpperCase(), color, size]);
      }
    let pg;
    codes.forEach(([code, col, size], j) => {
      let i = j % 32;
      if (!i) {
        pg = sheet();
        sheets.push(pg.c);
        pg.text("SKU catalogue", 80, 126, 54, true);
        pg.text("Page " + sheets.length, 1330, 122);
        pg.line(80, 160, 1480);
        pg.text("SKU", 80, 230, 28, true);
        pg.text("Colour", 1020, 230, 28, true);
        pg.text("Size", 1320, 230, 28, true);
      }
      let y = 292 + i * 62;
      pg.text(code, 80, y, 30, false, 900);
      pg.text(col, 1020, y, 30, false, 270);
      pg.text(size, 1320, y, 30, false, 250);
      pg.line(80, y + 17, 1490);
    });
  }
  function shipping() {
    ensure(
      /^[A-Za-z0-9./_-]+$/.test(val("awb")),
      "Check tracking ID. Use letters, digits, hyphens, periods, slashes or underscores.",
    );
    ensure(
      /^[1-9]\d{5}$/.test(val("pin")) &&
        /^(?:\+?91[ -]?)?\d{10}$/.test(val("phone")),
      "Enter a six-digit PIN and ten-digit phone number.",
    );
    ensure(
      /^\d+$/.test(val("grams")) && +val("grams") > 0,
      "Use a positive weight in grams.",
    );
    if (sel("pay"))
      ensure(number(val("cod")) > 0, "Enter the amount to collect.");
    let { c, text, line, wrap, bars } = sheet(true);
    text(val("courier"), 38, 68, 35, true, 394);
    text(
      sel("pay") ? "COD " + money(+val("cod")) : "PREPAID",
      762,
      68,
      34,
      true,
      310,
      "right",
    );
    line(38, 98, 724);
    bars(val("awb"), "CODE128", 20, 133, 760, 140);
    text(val("awb"), 400, 314, 32, true, 740, "center");
    line(38, 343, 724);
    text("SHIP TO", 38, 394, 25, true);
    text(val("name"), 38, 450, 38, true, 725);
    wrap(val("dest"), 38, 500, 724, 4, 28);
    text("PIN  " + val("pin"), 38, 695, 44, true);
    text(val("phone"), 762, 695, 29, true, 355, "right");
    line(38, 725, 724);
    text("Order  " + val("order"), 38, 779, 28, true, 515);
    text(val("grams") + " g", 762, 779, 27, false, 183, "right");
    text(val("contents"), 38, 829, 27);
    line(38, 863, 724);
    text("RETURN TO", 38, 915, 24, true);
    wrap(val("back"), 38, 961, 724, 6, 25);
    sheets.push(c);
  }

  [invoice, barPages, skuPages, shipping][kind]();
  return { sheets, codes };
}
