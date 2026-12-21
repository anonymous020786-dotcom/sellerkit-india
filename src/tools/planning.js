import { money, pct, kg, icon, saveReport } from "./common.js";
import { tools, cats, markets } from "./rates.js";
export function mountPlan($, i, current, states, planInputs) {
  let form = $("#inputs"),
    values = states[current],
    output = true;
  const planning = $("#planning"),
    panel = $("#planner"),
    buttons = [...planning.querySelectorAll("button")];
  let mode = 0,
    report = [];
  const sample =
    "SKU,Price,Cost,Weight_g\nSHIRT-S,899,420,450\nSHIRT-M,999,460,550\nSHIRT-L,1199,510,720";
  function clearPlan() {
    mode = 0;
    panel.hidden = true;
    planning.hidden = current < 5 || current > 7;
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(!j)));
  }
  function planField(id, label, value, options) {
    let markup = options
      ? '<select id="' +
        id +
        '">' +
        options
          .map((v, j) => '<option value="' + j + '">' + v + "</option>")
          .join("") +
        "</select>"
      : '<input id="' +
        id +
        '" type="number" required step="0.01" min="0" max="' +
        (label.includes("%") ? 100 : 10000000) +
        '" placeholder="Enter rate">';
    return (
      "<label>" + label + '<span class="field">' + markup + "</span></label>"
    );
  }
  function openPlan(i) {
    clearPlan();
    if (!i) return;
    mode = i;
    panel.hidden = false;
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    const m = current - 5,
      existing = (j) =>
        states[5 + j] ||
        tools[5 + j][3].flatMap((g) =>
          g.slice(2).map((f) => (Array.isArray(f[1]) ? 0 : f[1])),
        );
    let am = existing(0),
      fk = existing(1),
      me = existing(2);
    let config =
      i === 1
        ? [
            ["catA", "Amazon category", am[0], cats],
            [
              "tierA",
              "Easy Ship tier",
              am[9],
              ["Standard", "Premium / Advanced", "Basic"],
            ],
            ["rateA", "Custom Amazon %", am[10]],
            ["zoneF", "Flipkart zone", fk[9], ["Local", "Zonal", "National"]],
            ["typeF", "Fulfilment", fk[10], ["Non-FBF", "FBF"]],
            ["rateF", "Flipkart % from ₹1,000", fk[11]],
            ["typeM", "Meesho shipping", me[9], ["Per 500 g", "Exact quote"]],
            ["firstM", "First 500 g or quote (₹)", me[10]],
            ["nextM", "Extra 500 g (₹)", me[11]],
          ]
        : i === 2
          ? [
              ["orders", "Orders shipped", 100],
              ["rto", "RTO % of shipped", 10],
              ["returns", "Returns % of delivered", 5],
              ["rtoLoss", "Loss per RTO (₹)", 90],
              ["returnLoss", "Loss per return (₹)", 150],
            ]
          : m === 1
            ? [["rateB", "Flipkart % from ₹1,000", fk[11]]]
            : m === 2
              ? [["extraB", "Extra 500 g (₹)", me[11]]]
              : [];
    const desc = [
      "",
      "Uses the price, parcel, taxes and product costs below across all channels. Enter seller-specific rates before choosing a winner.",
      "RTO means return to origin before delivery. Enter total unrecovered costs per failed order, including lost stock and freight. Remove return allowances from the calculator below to avoid double counting.",
      "Use one category and parcel size per batch. Each row replaces the price, cost and packed weight below. All other settings, including GST and shipping rules, apply to every row.",
    ][i];
    panel.innerHTML =
      '<div class="row"><h2>' +
      icon(["", "profit", "reset", "box"][i]) +
      buttons[i].textContent +
      '</h2><button id="dismiss" aria-label="Close planner">' +
      icon("close") +
      '</button></div><p class="note">' +
      desc +
      '</p><div class="planfields">' +
      config.map((a) => planField(...a)).join("") +
      "</div>" +
      (i === 3
        ? '<div class="batch"><label>Paste CSV or spreadsheet rows<textarea id="batchData" spellcheck="false"></textarea></label><div><label>Import CSV<input type="file" id="file" accept=".csv,.txt,.tsv"></label><button id="sample">Download template</button><p class="note">Up to 1,000 rows. Use plain numbers without currency symbols or thousands separators.</p></div></div>'
        : "") +
      '<div id="planResult" aria-live="polite"></div><button id="planExport" class="secondary">' +
      icon("download") +
      "Export results</button>";
    $("#dismiss").onclick = () => openPlan(0);
    for (let [id, , value] of config) {
      let el = $("#" + id);
      el.value = planInputs[id] ?? value;
      if (id === "orders") {
        el.min = 1;
        el.step = 1;
      }
      el.oninput = () => {
        planInputs[id] = el.value;
        refreshPlan();
      };
    }
    if (i === 3) {
      let input = $("#batchData");
      input.value = planInputs.data ?? sample;
      input.oninput = () => {
        planInputs.data = input.value;
        refreshPlan();
      };
      $("#sample").onclick = () =>
        saveReport(
          sample.split("\n").map((x) => x.split(",")),
          "template",
        );
      $("#file").onchange = async (ev) => {
        let f = ev.target.files[0];
        if (!f) return;
        if (f.size > 500000) {
          input.value = "";
          input.oninput();
          $("#planResult").textContent = "File exceeds 500 KB.";
          return;
        }
        input.value = await f.text();
        if (input.isConnected) input.oninput();
      };
    }
    $("#planExport").onclick = () =>
      saveReport(report, markets[m] + "-" + buttons[i].textContent);
    refreshPlan();
  }
  buttons.forEach((b, i) => (b.onclick = () => openPlan(i)));
  function refreshPlan() {
    if (!mode) return;
    const target = $("#planResult"),
      m = current - 5,
      v = values.map(Number),
      s = v[1],
      weight = Math.max(v[5], (v[6] * v[7] * v[8]) / 5);
    target.replaceChildren();
    report = [];
    $("#planExport").style.display = "none";
    const show = (id, yes) =>
      ($("#" + id).closest("label").style.display = yes ? "" : "none");
    const read = (id) => {
      let el = $("#" + id);
      if (!el.validity.valid)
        throw Error(
          "Check " + el.parentElement.parentElement.firstChild.textContent,
        );
      return +el.value;
    };
    function calc(j, data) {
      const out = tools[5 + j][4](data),
        rows = out[7],
        fee = rows.find((a) => a[0].startsWith("Shipping"))[1];
      return {
        net: rows.at(-1)[1],
        margin: out[3],
        fees: out[5],
        ship: money(fee),
        commission: money(rows[4][1]),
      };
    }
    function status(msg) {
      let el = document.createElement("p");
      el.className = "notice";
      el.textContent = msg;
      target.append(el);
    }
    function table(rows) {
      report = rows;
      let box = document.createElement("div"),
        t = document.createElement("table");
      box.className = "tablebox";
      rows.forEach((r, j) => {
        let tr = t.insertRow();
        r.forEach((x, k) => {
          let cell = document.createElement(j ? "td" : "th");
          cell.textContent = x;
          tr.append(cell);
          if (j && k === 1)
            cell.className = String(x).includes("₹-") ? "negative" : "value";
        });
      });
      box.append(t);
      target.append(box);
      $("#planExport").style.display = "flex";
    }
    try {
      if (mode === 1) {
        show("rateA", read("catA") === cats.length - 1);
        show("rateF", s >= 1000);
        show("nextM", weight > 500 && !read("typeM"));
        if (
          Array.from(form.elements).some(
            (el, j) =>
              ((j >= 1 && j <= 8) || j >= v.length - 3) && !el.validity.valid,
          )
        )
          throw Error("Check shared cost and parcel fields below.");
        const res = markets.map((name, j) => {
          try {
            let cat = j ? 0 : read("catA"),
              extra =
                j === 0
                  ? [read("tierA"), cat === cats.length - 1 ? read("rateA") : 0]
                  : j === 1
                    ? [
                        read("zoneF"),
                        read("typeF"),
                        s >= 1000 ? read("rateF") : 0,
                      ]
                    : [
                        read("typeM"),
                        read("firstM"),
                        weight > 500 && !read("typeM") ? read("nextM") : 0,
                      ];
            return {
              name,
              ...calc(j, [cat, ...v.slice(1, 9), ...extra, ...v.slice(-3)]),
            };
          } catch (e) {
            return { name, error: e.message };
          }
        });
        const best = Math.max(...res.map((x) => x.net ?? -Infinity));
        status(
          res.some((x) => x.error)
            ? "Comparison incomplete. Check the rows below."
            : "Highest net profit per unit • " +
                res
                  .filter((x) => x.net === best)
                  .map((x) => x.name)
                  .join(" & ") +
                " · " +
                money(best),
        );
        table([
          [
            "Marketplace",
            "Net profit",
            "Margin",
            "Fees incl. GST",
            "Shipping",
            "Commission",
          ],
          ...res.map((x) =>
            x.error
              ? [x.name, "—", x.error, "—", "—", "—"]
              : [x.name, money(x.net), x.margin, x.fees, x.ship, x.commission],
          ),
        ]);
      } else if (mode === 2) {
        if (!output)
          throw Error("Complete the marketplace calculator below first.");
        let qty = read("orders"),
          failed = (qty * read("rto")) / 100,
          returned = ((qty - failed) * read("returns")) / 100,
          kept = qty - failed - returned,
          net = calc(m, v).net,
          a = failed * read("rtoLoss"),
          b = returned * read("returnLoss"),
          total = kept * net - a - b;
        status(
          "Expected profit · " +
            money(total) +
            "   /   " +
            money(total / qty) +
            " per shipped order",
        );
        table([
          ["Outcome", "Profit contribution", "Expected orders"],
          ["Kept orders", money(kept * net), kept.toFixed(2)],
          ["Return to origin", money(-a), failed.toFixed(2)],
          ["Customer returns", money(-b), returned.toFixed(2)],
          ["All shipments", money(total), qty],
        ]);
      } else {
        if (
          Array.from(form.elements).some(
            (el, j) =>
              ![1, 2, 5].includes(j) &&
              !(m === 1 && j === 11) &&
              !(m === 2 && j === 11) &&
              !el.disabled &&
              !el.validity.valid,
          )
        )
          throw Error("Complete the shared settings below.");
        let lines = $("#batchData")
          .value.trim()
          .split(/\r?\n/)
          .filter((x) => x.trim());
        if (/^"?sku"?[,\t]/i.test(lines[0])) lines.shift();
        if (!lines.length || lines.length > 1000)
          throw Error("Enter 1–1,000 product rows.");
        let sum = 0,
          ok = 0,
          loss = 0;
        let rows = lines.map((line, k) => {
          try {
            const cells = line
              .split(/[,\t]/)
              .map((t) => t.trim().replace(/^"(.*)"$/, "$1"));
            if (
              cells.length !== 4 ||
              !/^([\p{L}\p{N}_])[\p{L}\p{N} ._\/-]{0,79}$/u.test(cells[0]) ||
              cells.slice(1).some((c) => !/^\d{1,9}(\.\d{1,2})?$/.test(c))
            )
              throw Error("Check SKU, price, cost and grams");
            let data = v.slice();
            data[1] = +cells[1];
            data[2] = +cells[2];
            data[5] = +cells[3];
            if (m === 1 && data[1] >= 1000) data[11] = read("rateB");
            if (
              m === 2 &&
              !data[9] &&
              Math.max(data[5], (data[6] * data[7] * data[8]) / 5) > 500
            )
              data[11] = read("extraB");
            const x = calc(m, data);
            sum += x.net;
            ok++;
            if (x.net < 0) loss++;
            return [
              cells[0],
              money(x.net),
              x.margin,
              x.fees,
              x.ship,
              ...cells.slice(1),
            ];
          } catch (e) {
            return ["Row " + (k + 1), "—", e.message, "", "", "", "", ""];
          }
        });
        status(
          ok +
            " of " +
            lines.length +
            " calculated · " +
            loss +
            " loss-making · " +
            money(sum) +
            " total for one unit per valid row",
        );
        table([
          [
            "SKU",
            "Net profit",
            "Margin",
            "Fees incl. GST",
            "Shipping",
            "Price",
            "Cost",
            "Grams",
          ],
          ...rows,
        ]);
      }
    } catch (e) {
      status(e.message);
    }
  }
  openPlan(i);
  $("#dismiss").hidden = true;
  return (next, valid) => {
    values = next;
    output = valid;
    refreshPlan();
  };
}
