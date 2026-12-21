import { useMemo, useRef, useState } from "react";
import { ExcelHelp } from "./frames.jsx";
import {
  createStore,
  itemHeader,
  orderHeader,
  stages,
  opLabels,
} from "./store.js";
import { money, icons, downloadOps, todayIN } from "./common.js";
const descriptions = [
  "Total received includes opening units and later restocks. Available stock excludes pending, packed, shipped and delivered orders.",
  "Use a unique order ID per SKU line. Add a suffix for split orders. Tracking IDs and statuses are updated manually.",
  "Items appear here when available units reach or fall below their alert level. Edit an item to record a restock.",
  "Sales exclude GST. Profit equals delivered sales less recorded goods cost and charges. Returns replace the original delivery and count only unrecovered charges on the outcome date.",
];
function Editor({ order, id, db, save }) {
  const source = order ? db.orders : db.items,
    idx = source.findIndex((r) => r[0] === id);
  const [row, setRow] = useState(
    () =>
      source[idx] ||
      (order
        ? [
            "",
            todayIN(),
            "Amazon India",
            db.items[0]?.[0],
            1,
            "",
            db.items[0]?.[3],
            0,
            "Pending",
            "",
            "",
          ]
        : ["", "", 0, 0, 5]),
  );
  const [extra, setExtra] = useState(0);
  if (order && !db.items.length)
    return (
      <>
        <p>Create a product before recording orders.</p>
        <a href="inventory.html">Open inventory →</a>
      </>
    );
  function submit(e) {
    e.preventDefault();
    const next = structuredClone(db),
      list = order ? next.orders : next.items,
      data = [...row];
    if (!order && id) data[2] = +data[2] + Number(extra);
    if (idx < 0) list.push(data);
    else list[idx] = data;
    save(next);
  }
  function change(j, value) {
    const next = row.with(j, value);
    if (order && j === 3) next[6] = db.items.find((p) => p[0] === value)[3];
    if (order && j === 8)
      next[10] = stages.indexOf(value) >= 3 ? todayIN() : "";
    setRow(next);
  }
  return (
    <form className="opForm" onSubmit={submit}>
      {(order ? orderHeader : itemHeader).map((label, j) => {
        const choices =
          order && j === 3
            ? db.items.map((p) => p[0])
            : order && j === 8
              ? stages
              : null;
        const type =
          order && [1, 10].includes(j)
            ? "date"
            : (order ? [4, 5, 6, 7] : [2, 3, 4]).includes(j)
              ? "number"
              : "text";
        const disabled = order && j === 10 && stages.indexOf(row[8]) < 3;
        const props = {
          name: "c" + j,
          required: !(order && j === 9) && !disabled,
          value: row[j],
          onChange: (e) => change(j, e.target.value),
        };
        return (
          <label key={j}>
            {label}
            {choices ? (
              <select {...props}>
                {choices.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            ) : (
              <input
                {...props}
                type={type}
                maxLength={100}
                min={type === "date" ? "2000-01-01" : "0"}
                step={type === "date" ? "1" : "0.01"}
                readOnly={!!id && !j}
                disabled={disabled}
              />
            )}
          </label>
        );
      })}
      {!order && id && (
        <label>
          Restock units
          <input
            type="number"
            min="0"
            value={extra}
            onChange={(e) => setExtra(e.target.value)}
          />
        </label>
      )}
      <p className="full note">
        {order
          ? "Enter prices excluding GST. Cancelled and returned units go back into stock."
          : "Enter cumulative stock received and unit cost in ₹. Cost changes apply to future orders."}
      </p>
      <button className="primary full">
        Save {order ? "order" : "product"}
      </button>
    </form>
  );
}
export default function Store({ index: i }) {
  const [store] = useState(() =>
    createStore({
      getItem: (k) => localStorage.getItem(k),
      setItem: (k, v) => localStorage.setItem(k, v),
    }),
  );
  const [db, setDb] = useState(store.data),
    [term, setTerm] = useState(""),
    [status, setStatus] = useState(""),
    [from, setFrom] = useState(""),
    [until, setUntil] = useState("");
  const [modal, setModal] = useState({}),
    [error, setError] = useState("");
  const dialog = useRef(null),
    file = useRef(null);
  const { cards, rows, sequence, columns, pdf } = useMemo(
    () => store.report(i, term.trim().toLowerCase(), status, from, until),
    [store, i, db, term, status, from, until],
  );
  function open(next) {
    setError("");
    setModal(next);
    dialog.current.showModal();
  }
  function edit(id) {
    open({
      title: (id ? "Edit " : "Add ") + (i === 1 ? "order" : "product"),
      edit: true,
      id,
    });
  }
  function save(data) {
    try {
      store.commit(data);
      setDb(data);
      dialog.current.close();
    } catch (err) {
      setError(err.message);
    }
  }
  async function read(e) {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = "";
    try {
      if (f.size > 5000000) throw Error("Choose a workbook under 5 MB.");
      const before = store.revision;
      const { data, added, updated } = store.parseStore(await f.arrayBuffer());
      open({
        title: "Review Excel import",
        message:
          added +
          " new records. " +
          updated +
          " matching IDs will be replaced. Other records will be kept. Available stock and reports will be recalculated.",
        data,
        before,
      });
    } catch (err) {
      open({ title: "Import failed", message: err.message });
    }
  }
  function exportPDF() {
    try {
      downloadOps(pdf(), opLabels[i] + ".pdf");
    } catch (err) {
      open({ title: "PDF export", message: err.message });
    }
  }
  function excel(blank) {
    downloadOps(
      new Blob([store.storeExcel(blank)]),
      blank ? "Template.xlsx" : "Store.xlsx",
    );
  }
  return (
    <div id="engine">
      <section id="ops">
        <div className="row opLine">
          <div id="opTitle">{opLabels[i]}</div>
        </div>
        <p id="opDesc">{descriptions[i]}</p>
        <div id="opCards">
          {cards.map(([label, value]) => (
            <div key={label}>
              {label}
              <b>{value}</b>
            </div>
          ))}
        </div>
        <div className="card opData">
          <div className="row opLine">
            {i !== 3 && (
              <input
                id="opSearch"
                placeholder="Search records"
                aria-label="Search records"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
              />
            )}
            {i === 1 && (
              <select
                id="opStatus"
                aria-label="Order status"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="">All statuses</option>
                {stages.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            )}
            {i === 3 && (
              <div id="opDates" className="row">
                <label>
                  From
                  <input
                    id="opFrom"
                    type="date"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </label>
                <label>
                  Through
                  <input
                    id="opUntil"
                    type="date"
                    value={until}
                    onChange={(e) => setUntil(e.target.value)}
                  />
                </label>
              </div>
            )}
            {i < 2 && (
              <button className="primary" id="opAdd" onClick={() => edit()}>
                {i ? "＋ Add order" : "＋ Add product"}
              </button>
            )}
          </div>
          <div className="tablebox">
            <table id="opTable">
              <thead>
                <tr>
                  {i !== 3 && <th />}
                  {sequence.map((k) => (
                    <th key={k}>{columns[k]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    {i !== 3 && (
                      <td>
                        <button onClick={() => edit(r[0])}>Edit</button>
                      </td>
                    )}
                    {sequence.map((k) => {
                      const currency =
                        i === 3 ? k >= 3 : i === 1 ? k >= 5 && k <= 7 : k === 3;
                      const style =
                        k !== 6
                          ? ""
                          : i === 3
                            ? r[k] < 0
                              ? "negative"
                              : "value"
                            : i === 1
                              ? ""
                              : r[k] === "In stock"
                                ? "value"
                                : "negative";
                      return (
                        <td key={k} className={style}>
                          {currency ? money(r[k]) : r[k]}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p id="opEmpty">
              {rows.length
                ? ""
                : i === 2
                  ? "No low-stock items."
                  : i === 3
                    ? "No completed orders for these dates."
                    : "No records found. Add a record or import an Excel workbook."}
            </p>
          </div>
          <div id="opActions">
            <button
              className="secondary"
              id="opPDF"
              disabled={!rows.length}
              onClick={exportPDF}
            >
              Download PDF
            </button>
            <button
              className="secondary"
              id="opExcel"
              onClick={() => excel(false)}
            >
              Export Excel
            </button>
            <button
              className="secondary"
              id="opImport"
              onClick={() => file.current.click()}
            >
              Import Excel
            </button>
            <button id="opBlank" onClick={() => excel(true)}>
              Blank template
            </button>
            <input
              ref={file}
              id="opFile"
              type="file"
              accept=".xlsx"
              hidden
              onChange={read}
            />
          </div>
          <p className="note" id="opNote">
            {store.broken
              ? "Storage unavailable. Check browser settings before adding records."
              : "Saved only in this browser. Export Excel regularly for backup. Excel includes all records. PDF uses the current filters."}
          </p>
        </div>
        <ExcelHelp />
      </section>
      <dialog ref={dialog} onClose={() => setModal({})}>
        <div className="row">
          <h2 id="modalTitle">{modal.title}</h2>
          <button
            aria-label="Close"
            id="close"
            onClick={() => dialog.current.close()}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d={icons.close} />
            </svg>
          </button>
        </div>
        <div id="content">
          {modal.edit ? (
            <Editor db={db} id={modal.id} order={i === 1} save={save} />
          ) : (
            modal.message
          )}
          {modal.data && (
            <button
              className="primary"
              onClick={() =>
                modal.before === store.revision
                  ? save(modal.data)
                  : setError("Please import again. The store changed.")
              }
            >
              Apply import
            </button>
          )}
          {error && (
            <p role="alert" className="negative">
              {error}
            </p>
          )}
        </div>
      </dialog>
    </div>
  );
}
