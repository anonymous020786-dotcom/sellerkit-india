import { useRef, useState } from "react";
import { createGenerator, configs, types, noteFor } from "./generate.js";
import { downloadOps, saveReport, routes } from "./common.js";
export default function Generator({ index: i }) {
  const fields = configs[i],
    name = types[i];
  const [values, setValues] = useState(() =>
    fields.map(([, v]) => (Array.isArray(v) ? v[0] : v)),
  );
  const [checks, setChecks] = useState([true, true, true, true]),
    [qty, setQty] = useState(1);
  const [busy, setBusy] = useState(false),
    [lines, setLines] = useState([]),
    [status, setStatus] = useState("Ready to generate.");
  const list = useRef(null),
    result = useRef(null);
  const mode = Array.isArray(fields[0]?.[1])
    ? fields[0][1].indexOf(values[0])
    : 0;
  const single = [14, 16, 23, 26].includes(i),
    fixed = !!((i === 24 && values[2]) || (i === 27 && mode && values[1]));
  const text = lines.join("\n");
  function clear() {
    setLines([]);
    setStatus("Ready to generate.");
  }
  async function run(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setLines([]);
    setStatus("Working…");
    try {
      const count = single || fixed ? 1 : Number(qty);
      if (!Number.isInteger(count) || count < 1 || count > 500)
        throw Error("Choose 1 to 500 results.");
      const make = await createGenerator(i, values, checks),
        out = [];
      for (let j = 0; j < count; j++) out.push(await make());
      if (i === 23) setValues([values[0], ""]);
      setLines(out);
      setStatus(
        count +
          " result" +
          (count === 1 ? "" : "s") +
          (i === 0 && count > 200 ? " • Use up to 200 for labels." : ""),
      );
      if (innerWidth < 800)
        requestAnimationFrame(() =>
          result.current?.scrollIntoView({ block: "nearest" }),
        );
    } catch (err) {
      setStatus(err.message || "Generation failed.");
    } finally {
      setBusy(false);
    }
  }
  function labels() {
    try {
      sessionStorage.setItem(
        "fromCodes",
        JSON.stringify([values[0], "1", text]),
      );
      location.href = routes.d1 + "#codes";
    } catch {
      setStatus("Storage unavailable. Copy the results into Bulk Barcodes.");
    }
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Copied");
    } catch {
      list.current.select();
      setStatus("Use your device’s Copy command.");
    }
  }
  return (
    <div id="engine">
      <div id="legacy">
        <div className="grid">
          <form
            id="inputs"
            className="card"
            onSubmit={run}
            autoComplete="off"
            onChange={clear}
          >
            <h2 id="genTitle">{name}</h2>
            <div id="options">
              <div className="fields">
                {fields.map(([label, v, min, max], j) => {
                  if (min === "checks")
                    return (
                      <div key={j} className="full checks">
                        {["A–Z", "a–z", "0–9", "Symbols"].map((l, k) => (
                          <label key={l}>
                            <input
                              type="checkbox"
                              id={"use" + k}
                              checked={checks[k]}
                              disabled={busy}
                              onChange={(e) =>
                                setChecks(checks.with(k, e.target.checked))
                              }
                            />
                            {l}
                          </label>
                        ))}
                      </div>
                    );
                  const props = {
                    id: "gc" + j,
                    disabled: busy || !!(i === 24 && j === 0 && fixed),
                    value: values[j],
                    onChange: (e) => setValues(values.with(j, e.target.value)),
                  };
                  const hidden =
                    (i === 15 && j === 2 && mode !== 2) ||
                    (i === 27 && j > 0 && !mode);
                  return (
                    <label
                      key={j}
                      hidden={hidden}
                      style={hidden ? { display: "none" } : undefined}
                      className={
                        ["password", "text", "search"].includes(min)
                          ? "full"
                          : ""
                      }
                    >
                      {label}
                      <span className="field">
                        {Array.isArray(v) ? (
                          <select {...props}>
                            {v.map((x) => (
                              <option key={x}>{x}</option>
                            ))}
                          </select>
                        ) : typeof v === "number" ? (
                          <input
                            {...props}
                            required
                            type="number"
                            min={min ?? -1e9}
                            max={max ?? 1e9}
                            step={i === 6 && j < 2 ? 0.000001 : 1}
                          />
                        ) : (
                          <input
                            {...props}
                            type={min}
                            maxLength={4096}
                            autoComplete="off"
                            required={min === "time" || i === 23 || i === 16}
                          />
                        )}
                      </span>
                    </label>
                  );
                })}
                {!single && (
                  <label>
                    Quantity (1–500)
                    <span className="field">
                      <input
                        type="number"
                        id="qty"
                        required
                        min="1"
                        max="500"
                        value={qty}
                        disabled={busy || fixed}
                        onChange={(e) => setQty(e.target.value)}
                      />
                    </span>
                  </label>
                )}
              </div>
              <p className="note">{noteFor(i)}</p>
              <button
                type="submit"
                id="run"
                className="primary"
                disabled={busy}
              >
                {i === 14
                  ? "Get my IP"
                  : i === 16
                    ? "Look up vendor"
                    : "Generate"}
              </button>
            </div>
          </form>
          <section
            ref={result}
            className="card"
            aria-live="polite"
            id="results"
          >
            <div className="hero">
              <h2>Results</h2>
            </div>
            <div className="body">
              <p id="status">{status}</p>
              <textarea
                ref={list}
                readOnly
                hidden={!lines.length}
                id="list"
                aria-label="Generated results"
                value={text}
              />
              <div id="downloads" hidden={!lines.length}>
                <button className="secondary" id="copy" onClick={copy}>
                  Copy all
                </button>
                <button
                  className="secondary"
                  id="txt"
                  onClick={() =>
                    downloadOps(
                      new Blob([text], { type: "text/plain" }),
                      name + ".txt",
                    )
                  }
                >
                  TXT
                </button>
                <button
                  className="secondary"
                  id="gcsv"
                  onClick={() =>
                    saveReport(
                      [
                        [name],
                        ...lines.map((v) => [/^[=+@-]/.test(v) ? "'" + v : v]),
                      ],
                      name,
                    )
                  }
                >
                  CSV
                </button>
                {i === 0 && (
                  <button
                    className="secondary"
                    id="barLink"
                    disabled={lines.length > 200}
                    onClick={labels}
                  >
                    Make barcode labels
                  </button>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
