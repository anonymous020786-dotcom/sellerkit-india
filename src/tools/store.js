import { money, todayIN } from "./common.js";
import { sheet, ensure, pdfBlob } from "./paper.js";
import * as fflate from "fflate";
export const opKey = "sellerkit-store-v1",
  stages = [
    "Pending",
    "Packed",
    "Shipped",
    "Delivered",
    "Cancelled",
    "Returned",
  ];
const itemHeader = [
    "SKU",
    "Product",
    "Total received",
    "Unit cost",
    "Alert at",
  ],
  orderHeader = [
    "Order ID",
    "Order date",
    "Channel",
    "SKU",
    "Quantity",
    "Unit sale ex GST",
    "Unit cost",
    "Total charges",
    "Status",
    "Tracking ID",
    "Outcome date",
  ];
const dailyHeader = [
  "Date",
  "Delivered",
  "Units",
  "Sales",
  "Goods cost",
  "Charges",
  "Profit",
];
const opLabels = ["Inventory", "Orders", "Low stock", "Daily reports"];
export { itemHeader, orderHeader, opLabels };
export function createStore(storage) {
  let db = { items: [], orders: [] },
    revision = null,
    broken = false;
  const escapeHTML = (s) =>
    String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&apos;");
  const rounded = (x) => Math.round((x + 1e-9) * 100) / 100;
  function checkDB(data) {
    ensure(
      Array.isArray(data.items) &&
        Array.isArray(data.orders) &&
        data.items.length + data.orders.length <= 10000,
      "Limit 10,000 total records per store.",
    );
    const product = new Map(),
      ids = new Set();
    function validate(row, cols, idx) {
      ensure(row.length === cols.length, "Check the number of columns.");
      row.forEach((v, j) => {
        let s = String(v ?? "").trim();
        ensure(s.length <= 100 && !/[\x00-\x1f]/.test(s), "Invalid " + cols[j]);
        row[j] = s;
      });
      for (let j of idx) {
        ensure(/^\d{1,8}(\.\d{1,2})?$/.test(row[j]), "Invalid " + cols[j]);
        row[j] = +row[j];
      }
    }
    function date(s) {
      return (
        /^20\d\d-\d\d-\d\d$/.test(s) &&
        !isNaN(Date.parse(s)) &&
        new Date(s).toISOString().slice(0, 10) === s
      );
    }
    data.items.forEach((p, i) => {
      validate(p, itemHeader, [2, 3, 4]);
      p[0] = p[0].toUpperCase();
      ensure(
        p[0] &&
          p[1] &&
          !product.has(p[0]) &&
          Number.isInteger(p[2]) &&
          Number.isInteger(p[4]),
        "Check product row " +
          (i + 2) +
          " for duplicate SKU, missing name or fractional stock.",
      );
      product.set(p[0], p[2]);
    });
    data.orders.forEach((o, i) => {
      validate(o, orderHeader, [4, 5, 6, 7]);
      o[3] = o[3].toUpperCase();
      ensure(
        o[0] &&
          !ids.has(o[0]) &&
          date(o[1]) &&
          o[2] &&
          product.has(o[3]) &&
          o[4] > 0 &&
          Number.isInteger(o[4]) &&
          stages.includes(o[8]),
        "Check order row " +
          (i + 2) +
          " for duplicate ID, unknown SKU, quantity, status or date.",
      );
      ensure(
        stages.indexOf(o[8]) < 3 ? !o[10] : date(o[10]) && o[10] >= o[1],
        "Check outcome date for " +
          o[0] +
          ". Only final statuses use an outcome date.",
      );
      ids.add(o[0]);
      if (stages.indexOf(o[8]) < 4) product.set(o[3], product.get(o[3]) - o[4]);
    });
    for (let [sku, n] of product)
      ensure(n >= 0, sku + " has insufficient stock by " + -n + " units.");
    return product;
  }
  function balances() {
    return checkDB(db);
  }
  function loadOps() {
    try {
      revision = storage.getItem(opKey);
      if (revision) {
        let incoming = JSON.parse(revision);
        checkDB(incoming);
        db = incoming;
      }
      broken = false;
    } catch {
      broken = true;
    }
  }
  function commit(data) {
    checkDB(data);
    ensure(
      !broken,
      "Storage cannot be read. Enable local storage or restore the original browser profile.",
    );
    ensure(
      storage.getItem(opKey) === revision,
      "Data changed in another tab. Reload before making changes.",
    );
    let json = JSON.stringify(data);
    storage.setItem(opKey, json);
    revision = json;
    db = data;
  }
  function stockRows() {
    let left = balances();
    return db.items.map((p) => [
      ...p,
      left.get(p[0]),
      left.get(p[0]) <= p[4] ? (left.get(p[0]) ? "Low" : "Out") : "In stock",
    ]);
  }
  function dailyRows() {
    let days = new Map();
    for (let o of db.orders) {
      if (!o[10]) continue;
      let r = days.get(o[10]) || [o[10], 0, 0, 0, 0, 0, 0];
      if (o[8] === "Delivered") {
        r[1]++;
        r[2] += o[4];
        r[3] = rounded(r[3] + o[4] * o[5]);
        r[4] = rounded(r[4] + o[4] * o[6]);
      }
      r[5] = rounded(r[5] + o[7]);
      r[6] = rounded(r[3] - r[4] - r[5]);
      days.set(r[0], r);
    }
    return [...days.values()].sort((a, b) => b[0].localeCompare(a[0]));
  }

  loadOps();
  function report(i, term = "", status = "", from = "", until = "") {
    const rows = stockRows(),
      low = rows.filter((p) => p[6] !== "In stock"),
      sales = dailyRows(),
      today = sales.find((r) => r[0] === todayIN());
    const opCols =
      i === 1
        ? orderHeader
        : i === 3
          ? dailyHeader
          : [...itemHeader, "Available", "Status"];
    const opRows = [rows, db.orders.slice().reverse(), low, sales][i].filter(
      (r) =>
        i === 3
          ? (!from || r[0] >= from) && (!until || r[0] <= until)
          : (!status || r[8] === status) &&
            r.join(" ").toLowerCase().includes(term),
    );
    const sum = (j) => opRows.reduce((t, r) => t + r[j], 0);
    let cards =
      i === 3
        ? [
            ["Delivered", sum(1)],
            ["Units sold", sum(2)],
            ["Sales", money(sum(3))],
            ["Profit", money(sum(6))],
          ]
        : [
            ["Available units", rows.reduce((t, r) => t + r[5], 0)],
            ["Low / out", low.length],
            ["Sales today", money(today?.[3] || 0)],
            ["Profit today", money(today?.[6] || 0)],
          ];
    const sequence =
      i === 1
        ? [0, 8, 3, 4, 2, 9, 1, 10, 5, 6, 7]
        : i === 3
          ? [0, 1, 2, 3, 4, 5, 6]
          : [0, 1, 5, 6, 4, 2, 3];

    return {
      cards,
      rows: opRows,
      columns: opCols,
      sequence,
      pdf: () => opsPDF(i, opRows, opCols),
    };
  }
  const xmlNS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main",
    relNS =
      "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    packageNS = "http://schemas.openxmlformats.org/package/2006/relationships";
  function storeExcel(blank = false) {
    let stock = stockRows(),
      sets = [
        ["Inventory", [...itemHeader, "Available", "Status"], stock, [3]],
        ["Orders", orderHeader, db.orders, [5, 6, 7]],
        ["Daily reports", dailyHeader, dailyRows(), [3, 4, 5, 6]],
        [
          "Low stock",
          [...itemHeader, "Available", "Status"],
          stock.filter((p) => p[6] !== "In stock"),
          [3],
        ],
      ];
    let files = {},
      put = (k, s) =>
        (files[k] = fflate.strToU8(
          '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + s,
        ));
    let rel = (i, type, target) =>
      '<Relationship Id="rId' +
      i +
      '" Type="' +
      relNS +
      "/" +
      type +
      '" Target="' +
      target +
      '"/>';
    put(
      "_rels/.rels",
      '<Relationships xmlns="' +
        packageNS +
        '">' +
        rel(1, "officeDocument", "xl/workbook.xml") +
        "</Relationships>",
    );
    put(
      "xl/_rels/workbook.xml.rels",
      '<Relationships xmlns="' +
        packageNS +
        '">' +
        sets
          .map((_, i) =>
            rel(i + 1, "worksheet", "worksheets/sheet" + (i + 1) + ".xml"),
          )
          .join("") +
        rel(5, "styles", "styles.xml") +
        "</Relationships>",
    );
    put(
      "xl/workbook.xml",
      '<workbook xmlns="' +
        xmlNS +
        '" xmlns:r="' +
        relNS +
        '"><sheets>' +
        sets
          .map(
            ([name], i) =>
              '<sheet name="' +
              name +
              '" sheetId="' +
              (i + 1) +
              '" r:id="rId' +
              (i + 1) +
              '"/>',
          )
          .join("") +
        "</sheets></workbook>",
    );
    let type = (path, t) =>
      '<Override PartName="/xl/' +
      path +
      '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.' +
      t +
      '+xml"/>';
    put(
      "[Content_Types].xml",
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        type("workbook", "sheet.main") +
        type("styles", "styles") +
        sets
          .map((_, i) => type("worksheets/sheet" + (i + 1), "worksheet"))
          .join("") +
        "</Types>",
    );
    put(
      "xl/styles.xml",
      '<styleSheet xmlns="' +
        xmlNS +
        '"><numFmts count="1"><numFmt numFmtId="164" formatCode="&quot;₹&quot;#,##0.00;[Red](&quot;₹&quot;#,##0.00);&quot;–&quot;"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF21448B"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFill="1" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>',
    );
    sets.forEach(([name, h, rows, amounts], i) => {
      if (blank) rows = [];
      const col = (j) => String.fromCharCode(65 + j);
      let cols = h
        .map(
          (v, j) =>
            '<col min="' +
            (j + 1) +
            '" max="' +
            (j + 1) +
            '" width="' +
            Math.min(
              55,
              Math.max(
                18,
                v.length + 6,
                ...rows.map((r) => String(r[j]).length + 6),
              ),
            ) +
            '" customWidth="1"/>',
        )
        .join("");
      let data = [h, ...rows]
        .map(
          (row, k) =>
            '<row r="' +
            (k + 1) +
            '" ht="' +
            (k ? 18 : 25) +
            '" customHeight="1">' +
            row
              .map(
                (v, j) =>
                  '<c r="' +
                  col(j) +
                  (k + 1) +
                  '" s="' +
                  (!k ? 1 : amounts.includes(j) ? 2 : 0) +
                  '" ' +
                  (typeof v === "number"
                    ? 't="n"><v>' + v + "</v>"
                    : 't="inlineStr"><is><t>' + escapeHTML(v) + "</t></is>") +
                  "</c>",
              )
              .join("") +
            "</row>",
        )
        .join("");
      put(
        "xl/worksheets/sheet" + (i + 1) + ".xml",
        '<worksheet xmlns="' +
          xmlNS +
          '"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>' +
          cols +
          "</cols><sheetData>" +
          data +
          '</sheetData><autoFilter ref="A1:' +
          col(h.length - 1) +
          (rows.length + 1) +
          '"/></worksheet>',
      );
    });
    return fflate.zipSync(files, { level: 4 });
  }
  function parseStore(buf) {
    ensure(buf.byteLength <= 5000000, "Choose a .xlsx file smaller than 5 MB.");
    let bytes = 0;
    const archive = fflate.unzipSync(new Uint8Array(buf), {
      filter: (e) => {
        if (
          !/^xl\/(workbook.xml|_rels\/workbook.xml.rels|sharedStrings.xml|worksheets\/sheet\d+.xml)$/.test(
            e.name,
          )
        )
          return false;
        bytes += e.originalSize;
        ensure(bytes <= 24000000, "Expanded Excel data is too large.");
        return true;
      },
    });
    function read(k) {
      ensure(
        archive[k],
        "Missing worksheet. Use the SellerKit Excel template.",
      );
      let s = fflate.strFromU8(archive[k]);
      ensure(!/<!DOCTYPE/i.test(s), "Unsupported XML.");
      const d = new DOMParser().parseFromString(s, "application/xml");
      ensure(!d.querySelector("parsererror"), "Invalid workbook XML.");
      return d;
    }
    let shared = archive["xl/sharedStrings.xml"]
      ? [...read("xl/sharedStrings.xml").querySelectorAll("si")].map(
          (s) => s.textContent,
        )
      : [];
    let wb = read("xl/workbook.xml"),
      rels = read("xl/_rels/workbook.xml.rels");
    function sheetRows(name, h) {
      let node = [...wb.querySelectorAll("sheet")].find(
        (n) => n.getAttribute("name") === name,
      );
      if (!node) return [];
      let id = node.getAttributeNS(relNS, "id"),
        path = [...rels.querySelectorAll("Relationship")]
          .find((el) => el.getAttribute("Id") === id)
          ?.getAttribute("Target");
      ensure(path, "Missing sheet relationship.");
      let doc = read(path.startsWith("/") ? path.slice(1) : "xl/" + path),
        list = [];
      for (let row of doc.querySelectorAll("sheetData row")) {
        let vals = Array(h.length).fill("");
        for (let c of row.querySelectorAll("c")) {
          let ref = c.getAttribute("r") || "";
          if (!/^[A-Z]\d+$/.test(ref)) continue;
          let j = ref.charCodeAt(0) - 65;
          if (j >= h.length) continue;
          ensure(
            !c.querySelector("f"),
            "Use plain values instead of formulas in " + name + " " + ref,
          );
          let v = c.querySelector("v")?.textContent || "",
            t = c.getAttribute("t");
          if (t === "s") v = shared[+v];
          else if (t === "inlineStr")
            v = c.querySelector("is")?.textContent || "";
          else if (
            name === "Orders" &&
            (j === 1 || j === 10) &&
            /^\d+$/.test(v) &&
            +v < 80000
          )
            v = new Date((+v - 25569) * 86400000).toISOString().slice(0, 10);
          vals[j] = String(v ?? "").trim();
        }
        if (vals.some(Boolean)) list.push(vals);
      }
      ensure(
        list.length && h.every((v, j) => v === list[0][j]),
        "Keep the template headers in " + name + ".",
      );
      return list.slice(1);
    }
    let incoming = [
        sheetRows("Inventory", itemHeader),
        sheetRows("Orders", orderHeader),
      ],
      data = structuredClone(db),
      added = 0,
      updated = 0;
    incoming.forEach((rows, j) => {
      let list = j ? data.orders : data.items,
        seen = new Set(),
        keys = new Map(list.map((r, k) => [r[0], k]));
      for (let row of rows) {
        let id = j ? row[0] : row[0].toUpperCase();
        ensure(!seen.has(id), "Repeated ID in import: " + id);
        seen.add(id);
        if (keys.has(id)) {
          list[keys.get(id)] = row;
          updated++;
        } else {
          list.push(row);
          added++;
        }
      }
    });
    ensure(added + updated, "No inventory or order rows to import.");
    checkDB(data);
    return { data, added, updated };
  }
  function opsPDF(opIndex, opRows, opCols) {
    const sheets = [];
    let pg;
    let order = opIndex === 1,
      daily = opIndex === 3,
      n = order ? 13 : daily ? 22 : 17;
    ensure(
      opRows.length <= n * 12,
      "Filter to " +
        n * 12 +
        " rows or fewer per PDF. Excel includes all records.",
    );
    let columns = daily
      ? [0, 1, 2, 3, 4, 5, 6]
      : order
        ? [0, 3, 4, 8, 1, 10]
        : [0, 2, 5, 4, 3, 6];
    let widths = daily
      ? [226, 166, 120, 238, 255, 219, 270]
      : order
        ? [307, 286, 120, 241, 270, 270]
        : [370, 230, 218, 202, 265, 209];
    let y = 0;
    opRows.forEach((r, j) => {
      if (j % n === 0) {
        pg = sheet();
        sheets.push(pg.c);
        pg.text(
          "SellerKit  /  " + opLabels[opIndex],
          80,
          130,
          49,
          true,
          1080,
          "left",
          pg.blue,
        );
        pg.text("Page " + sheets.length, 1570, 130, 30, true, 350, "right");
        pg.text(
          "Generated " +
            todayIN() +
            "   •   " +
            opRows.length +
            " matching records   •   INR",
          80,
          195,
          28,
        );
        if (daily)
          pg.text(
            "Sales " +
              money(opRows.reduce((s, r) => s + r[3], 0)) +
              "     Profit " +
              money(opRows.reduce((s, r) => s + r[6], 0)),
            80,
            260,
            34,
            true,
          );
        y = 330;
        let x = 80;
        columns.forEach((k, i) => {
          pg.text(opCols[k], x, y, 27, true, widths[i] - 12, "left", pg.blue);
          x += widths[i];
        });
        pg.line(80, y + 22, 1494);
      }
      y += 65;
      let x = 80;
      columns.forEach((k, i) => {
        let v =
          (daily && k >= 3) || (!daily && !order && k === 3)
            ? money(r[k])
            : String(r[k]);
        pg.text(v, x, y, 27, false, widths[i] - 12);
        x += widths[i];
      });
      if (!daily) {
        y += 45;
        pg.text(
          order
            ? r[2] +
                "   •   Tracking " +
                (r[9] || "—") +
                "   •   Unit sale " +
                money(r[5]) +
                "   •   Charges " +
                money(r[7])
            : r[1],
          80,
          y,
          25,
          false,
          1494,
        );
      }
      pg.line(80, y + 20, 1494);
    });
    return pdfBlob(sheets, 0);
  }

  return {
    get data() {
      return db;
    },
    get broken() {
      return broken;
    },
    get revision() {
      return revision;
    },
    report,
    commit,
    storeExcel,
    parseStore,
  };
}
