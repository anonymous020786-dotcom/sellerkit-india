import { useLayoutEffect, useRef, useState } from "react";
import { documentFields, drawDocument, hints } from "./documents.js";
import { pdfBlob } from "./paper.js";
import { saveReport, routes, downloadOps, icons } from "./common.js";
const names = [
  "GST Invoice",
  "Bulk Barcodes",
  "SKU Generator",
  "Shipping Label",
];
function initial(kind, fields) {
  let cached = [];
  if (kind === 1 && location.hash === "#codes") {
    try {
      const x = JSON.parse(sessionStorage.getItem("fromCodes"));
      if (
        Array.isArray(x) &&
        x.length === 3 &&
        x.every((v) => typeof v === "string") &&
        fields[0].options.includes(x[0])
      )
        cached = x;
    } catch {}
  }
  return Object.fromEntries(fields.map((f, k) => [f.id, cached[k] ?? f.value]));
}
export default function Documents({ index: i }) {
  const [fields] = useState(() => documentFields(i)),
    [values, setValues] = useState(() => initial(i, fields));
  const [pages, setPages] = useState({ sheets: [], codes: [] }),
    [page, setPage] = useState(0);
  const preview = useRef(null);
  useLayoutEffect(() => {
    document.getElementById("paper").textContent =
      "@page {size:" + (i === 3 ? "4in 6in" : "A4") + ";margin:0}";
    try {
      const next = drawDocument(i, fields, values);
      preview.current.replaceChildren(...next.sheets);
      setPages(next);
    } catch (e) {
      preview.current.textContent = e.message;
      setPages({ sheets: [], codes: [] });
    }
    setPage(0);
  }, [values, i, fields]);
  const { sheets, codes } = pages,
    n = sheets.length;
  useLayoutEffect(() => {
    sheets.forEach((c, k) => (c.hidden = k !== page));
  }, [page, sheets]);
  function print() {
    document.body.classList.add("printing");
    try {
      window.print();
    } finally {
      document.body.classList.remove("printing");
    }
  }
  function labels() {
    if (codes.some((r) => r[0].length > 20)) {
      alert("Shorten the SKU to 20 characters for these labels.");
      return;
    }
    try {
      sessionStorage.setItem(
        "fromCodes",
        JSON.stringify(["Code 128", "1", codes.map((r) => r[0]).join("\n")]),
      );
      location.href = routes.d1 + "#codes";
    } catch {
      alert(
        "Storage unavailable. Export the SKUs as CSV and paste them into Bulk Barcodes.",
      );
    }
  }
  return (
    <div id="engine">
      <div id="legacy">
        <section id="docs">
          <div id="docname">{names[i]}</div>
          <p>
            Enter your details to preview, print or download. Drafts stay in
            this tab until you reload.
          </p>
          <div className="grid">
            <form
              className="card"
              id="maker"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="notice">{hints[i]}</div>
              <div className="fields">
                {fields.map(({ id, label, max, type, options }) => {
                  const props = {
                    id: "d_" + id,
                    value: values[id],
                    onChange: (e) =>
                      setValues({ ...values, [id]: e.target.value }),
                    required: !["buyerid", "to"].includes(id),
                  };
                  return (
                    <label
                      key={id}
                      className={type === "textarea" ? "full" : ""}
                    >
                      {label}
                      {type === "textarea" ? (
                        <textarea {...props} maxLength={max} />
                      ) : (
                        <span className="field">
                          {options ? (
                            <select {...props}>
                              {options.map((x) => (
                                <option key={x}>{x}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              {...props}
                              type={type}
                              maxLength={max}
                              disabled={
                                id === "cod" && values.pay === "Prepaid"
                              }
                              autoComplete="off"
                            />
                          )}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </form>
            <section id="docview" className="card">
              <div className="row">
                <h2 id="pageNo">
                  {n
                    ? (i === 3 ? "4 × 6 in" : "A4") +
                      " · " +
                      (page + 1) +
                      " / " +
                      n
                    : "Preview"}
                </h2>
                <div id="pager" hidden={n < 2}>
                  <button
                    id="prevDoc"
                    aria-label="Previous page"
                    onClick={() => setPage((page + n - 1) % n)}
                  >
                    ←
                  </button>
                  <button
                    id="nextDoc"
                    aria-label="Next page"
                    onClick={() => setPage((page + 1) % n)}
                  >
                    →
                  </button>
                </div>
              </div>
              <div id="preview" ref={preview} />
              <div className="row" id="docactions">
                <button
                  className="primary"
                  id="pdfDoc"
                  disabled={!n}
                  onClick={() =>
                    downloadOps(pdfBlob(sheets, i), names[i] + ".pdf")
                  }
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24">
                    <path d={icons.download} />
                  </svg>
                  Download PDF
                </button>
                <button
                  className="secondary"
                  id="printDoc"
                  disabled={!n}
                  onClick={print}
                >
                  Print
                </button>
                {i === 2 && (
                  <>
                    <button
                      className="secondary"
                      id="skuCSV"
                      disabled={!n}
                      onClick={() =>
                        saveReport(
                          [["SKU", "Colour", "Size"], ...codes],
                          "SKUs",
                        )
                      }
                    >
                      CSV
                    </button>
                    <button
                      className="secondary"
                      id="toBars"
                      disabled={!n}
                      onClick={labels}
                    >
                      Make barcodes
                    </button>
                  </>
                )}
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  );
}
