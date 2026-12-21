import JsBarcode from "jsbarcode";
function ensure(test, msg) {
  if (!test) throw Error(msg);
}
function number(s, max = 1e7) {
  ensure(
    /^\d+(\.\d{1,2})?$/.test(s) && +s <= max,
    "Check numeric inputs. Use up to two decimal places without currency symbols.",
  );
  return +s;
}
function sheet(label = false) {
  const c = document.createElement("canvas");
  c.width = label ? 800 : 1654;
  c.height = label ? 1200 : 2339;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "white";
  ctx.fillRect(0, 0, c.width, c.height);
  const ink = "#14233f",
    blue = "#2157c3";
  function line(x, y, w) {
    ctx.fillStyle = "#bdc9db";
    ctx.fillRect(x, y, w, 2);
  }
  function text(
    t,
    x,
    y,
    size = 30,
    bold = false,
    width = c.width - x - 35,
    align = "left",
    color = ink,
  ) {
    ctx.textAlign = align;
    ctx.fillStyle = color;
    ctx.font = (bold ? "bold " : "") + size + 'px "Segoe UI",Arial,sans-serif';
    ensure(
      ctx.measureText(t).width <= width * 1.6,
      "Shorten the text to fit the page: " + String(t).slice(0, 22),
    );
    ctx.fillText(t, x, y, width);
  }
  function wrap(str, x, y, width, max, size = 29) {
    ctx.font = size + 'px "Segoe UI",Arial,sans-serif';
    let lines = [],
      row = "";
    for (let part of str.split(/\s+/)) {
      let next = (row + " " + part).trim();
      if (row && ctx.measureText(next).width > width) {
        lines.push(row);
        row = part;
      } else row = next;
    }
    lines.push(row);
    ensure(
      lines.length <= max,
      "Shorten the address or description: " + str.slice(0, 24),
    );
    lines.forEach((l, i) => text(l, x, y + i * (size + 9), size, false, width));
  }
  function bars(value, fmt, x, y, width, height) {
    const tmp = document.createElement("canvas");
    try {
      JsBarcode(tmp, value, {
        format: fmt,
        width: 2,
        height,
        margin: 0,
        displayValue: false,
        flat: true,
      });
    } catch {
      throw Error("Invalid " + fmt + " barcode or check digit: " + value);
    }
    const modules = tmp.width / 2,
      scale = Math.min(4, Math.floor(width / (modules + 24)));
    ensure(scale >= 2, "Code is too wide. Use fewer characters: " + value);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(
      tmp,
      Math.round(x + (width - modules * scale) / 2),
      y,
      modules * scale,
      height,
    );
  }
  return { c, text, line, wrap, bars, blue };
}
function pdfBlob(sheets, kind) {
  let chunks = [],
    pos = 0,
    idx = [0],
    enc = new TextEncoder(),
    w = kind === 3 ? 288 : 595.28,
    h = kind === 3 ? 432 : 841.89;
  function add(data) {
    let part = typeof data === "string" ? enc.encode(data) : data;
    chunks.push(part);
    pos += part.length;
  }
  function obj(n, str) {
    idx[n] = pos;
    add(n + " 0 obj\n" + str + "\nendobj\n");
  }
  add("%PDF-1.4\n");
  obj(1, "<< /Type /Catalog /Pages 2 0 R >>");
  obj(
    2,
    "<< /Type /Pages /Count " +
      sheets.length +
      " /Kids [" +
      sheets.map((_, i) => 3 + i * 3 + " 0 R").join(" ") +
      "] >>",
  );
  sheets.forEach((c, i) => {
    let k = 3 + i * 3,
      cmd = "q " + w + " 0 0 " + h + " 0 0 cm /I Do Q",
      data = Uint8Array.from(
        atob(c.toDataURL("image/jpeg", 0.98).split(",")[1]),
        (x) => x.charCodeAt(0),
      );
    obj(
      k,
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " +
        w +
        " " +
        h +
        "] /Resources << /XObject << /I " +
        (k + 2) +
        " 0 R >> >> /Contents " +
        (k + 1) +
        " 0 R >>",
    );
    obj(
      k + 1,
      "<< /Length " + cmd.length + " >>\nstream\n" + cmd + "\nendstream",
    );
    idx[k + 2] = pos;
    add(
      k +
        2 +
        " 0 obj\n<< /Type /XObject /Subtype /Image /Width " +
        c.width +
        " /Height " +
        c.height +
        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
        data.length +
        " >>\nstream\n",
    );
    add(data);
    add("\nendstream\nendobj\n");
  });
  let offset = pos;
  add("xref\n0 " + idx.length + "\n0000000000 65535 f \n");
  idx.slice(1).forEach((n) => add(String(n).padStart(10, "0") + " 00000 n \n"));
  add(
    "trailer\n<< /Size " +
      idx.length +
      " /Root 1 0 R >>\nstartxref\n" +
      offset +
      "\n%%EOF\n",
  );
  return new Blob(chunks, { type: "application/pdf" });
}

export { sheet, ensure, number, pdfBlob };
