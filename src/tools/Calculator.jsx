import { Fragment, useLayoutEffect, useRef, useState } from "react";
import { tools, markets, cats, links, notes, colors } from "./rates.js";
import { icons, money, routes, saveReport } from "./common.js";
import { PlanFrame } from "./frames.jsx";
import { mountPlan } from "./planning.js";
const storage = "sellerkit-v1";
function readSaved() {
  try {
    return JSON.parse(localStorage.getItem(storage))
      .filter(
        (x) =>
          x &&
          Number.isInteger(x.i) &&
          tools[x.i] &&
          typeof x.name === "string" &&
          Array.isArray(x.v) &&
          x.v.every((n) => typeof n === "string" && Number.isFinite(+n)),
      )
      .slice(0, 50);
  } catch {
    return [];
  }
}
function defaults(i) {
  return tools[i][3].flatMap((group) =>
    group.slice(2).map(([, v]) => (Array.isArray(v) ? "0" : String(v))),
  );
}
function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={icons[name]} />
    </svg>
  );
}
function limits(i, u = "₹") {
  const small = i === 3 && u !== "₹";
  return {
    min: small ? 0.0001 : 0,
    max: u === "%" ? 100 : small ? 10000 : 1e9,
    step: small ? 0.0001 : 0.01,
  };
}
function visible(i, v, j) {
  if (i === 5 && j === 10) return +v[0] === cats.length - 1;
  if (i === 6 && j === 11) return +v[1] >= 1000;
  if (i === 7 && j === 11)
    return !+v[9] && Math.max(+v[5], (v[6] * v[7] * v[8]) / 5) > 500;
  return true;
}
function Results({ data, download }) {
  const [label, total, l1, v1, l2, v2, title, rows] = data;
  const sum = rows.reduce((s, [, n]) => s + Math.abs(n), 0);
  return (
    <>
      <div className="hero">
        <svg
          aria-hidden="true"
          viewBox="0 0 490 215"
          preserveAspectRatio="none"
        >
          {Array.from({ length: 18 }, (_, i) => (
            <path
              key={i}
              d={
                "M120 230 Q265 " +
                (95 + i * 6) +
                " 355 " +
                (118 + i * 4) +
                " T530 " +
                (-80 + i * 8)
              }
            />
          ))}
        </svg>
        <div className="row">
          {label}
          <span className="live">Live</span>
        </div>
        <strong>{total}</strong>
        <div className="metrics">
          <div>
            {l1}
            <b>{v1}</b>
          </div>
          <div>
            {l2}
            <b>{v2}</b>
          </div>
        </div>
      </div>
      <div className="body">
        <h2>{title}</h2>
        <div className="bar">
          {rows.map(([, n], j) => (
            <div
              key={j}
              style={{
                background: colors[j],
                width: (sum ? (Math.max(0, n) / sum) * 100 : 0) + "%",
              }}
            />
          ))}
        </div>
        {rows.map(([l, n], j) => (
          <div className="row item" key={j}>
            <span className="label">
              <i
                className="dot"
                style={{ background: n < 0 ? "#db4057" : colors[j] }}
              />
              {l}
            </span>
            <b>{money(n)}</b>
          </div>
        ))}
        <button
          className="secondary"
          id="export"
          onClick={() =>
            download([
              [label, total],
              [l1, v1],
              [l2, v2],
              ...rows.map(([l, n]) => [l, money(n)]),
            ])
          }
        >
          <Icon name="download" />
          Download CSV
        </button>
      </div>
    </>
  );
}
export default function Calculator({ index, planning }) {
  const [i, setIndex] = useState(planning ? 5 : index),
    [saved, setSaved] = useState(readSaved),
    [title, setTitle] = useState(""),
    [query, setQuery] = useState("");
  const [states, setStates] = useState(() => {
    const all = tools.map((_, k) => defaults(k));
    const item =
      location.hash.startsWith("#saved-") &&
      saved[Number(location.hash.slice(7))];
    if (item && item.i === i && item.v.length === all[i].length)
      all[i] = item.v;
    return all;
  });
  const profiles = useRef({}),
    dialog = useRef(null),
    form = useRef(null),
    planner = useRef(),
    planInputs = useRef({});
  const v = states[i],
    [name, sub, method, groups, compute] = tools[i],
    fields = groups.flatMap((g) => g.slice(2));
  const show = (j) => visible(i, v, j);
  const matches = (k) =>
    k === cats.length - 1 ||
    cats[k].toLowerCase().includes(query.toLowerCase().trim());
  let data,
    error,
    missing = -1;
  try {
    for (const [j, [label, type, u]] of fields.entries()) {
      if (!show(j) || Array.isArray(type)) continue;
      const { min, max, step } = limits(i, u);
      if (
        v[j] === "" ||
        +v[j] < min ||
        +v[j] > max ||
        Math.abs(+v[j] - Math.round(+v[j] / step) * step) > 1e-7
      ) {
        if (i >= 5 && j >= 9 && !v[j]) missing = j;
        throw Error(
          label +
            " must be between " +
            min +
            " and " +
            max +
            " in increments of " +
            step +
            ".",
        );
      }
    }
    data = compute(v.map(Number));
  } catch (err) {
    error = err.message;
  }
  useLayoutEffect(() => {
    if (planning)
      planner.current = mountPlan(
        (s) => document.querySelector(s),
        index,
        i,
        states,
        planInputs.current,
      );
  }, [i, planning, index]);
  useLayoutEffect(() => {
    planner.current?.(v, !!data);
  }, [v, i]);
  function change(j, value) {
    const next = v.with(j, value);
    if (i > 5) {
      const key = i + "-" + next[0] + "-" + next[9],
        start = i === 6 ? 11 : 10;
      if (j === 0 || j === 9) {
        for (let k = start; k <= 11; k++)
          next[k] = profiles.current[key]?.[k] ?? "";
      } else if (j >= start && j <= 11) profiles.current[key] = next;
    }
    setStates(states.with(i, next));
  }
  function modal(text) {
    setTitle(text);
    dialog.current.showModal();
  }
  function persist(next, message) {
    setSaved(next);
    try {
      localStorage.setItem(storage, JSON.stringify(next));
      modal(message);
    } catch {
      modal("Saved for this session only");
    }
  }
  function load(x, j) {
    if (x.i !== i) {
      location.href = routes["c" + x.i] + "#saved-" + j;
      return;
    }
    setQuery("");
    setStates(states.with(i, x.v));
    dialog.current.close();
  }
  function download(rows) {
    saveReport(
      [
        ["Input", "Value"],
        ...fields.flatMap(([l, type, u = "₹"], j) =>
          show(j)
            ? [[l, Array.isArray(type) ? type[v[j]] : v[j] + " " + u]]
            : [],
        ),
        ["Result", "Value"],
        ...rows,
      ],
      name,
    );
  }
  let pos = 0;
  return (
    <>
      <div className="actionbar">
        <button id="saved" onClick={() => modal("Saved calculations")}>
          <Icon name="save" />
          <span>Saved</span>
        </button>
        <button id="help" onClick={() => modal("How to use")}>
          <Icon name="help" />
          <span>How to use</span>
        </button>
        {planning && (
          <label>
            Marketplace{" "}
            <select
              id="marketPick"
              value={i}
              onChange={(e) => {
                setIndex(+e.target.value);
                setQuery("");
              }}
            >
              {markets.map((m, k) => (
                <option key={m} value={k + 5}>
                  {m}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div id="engine">
        <div id="legacy">
          <div className="row intro">
            <div>
              <div id="internalTitle">{name} Calculator</div>
              <p id="subtitle">{sub}</p>
            </div>
            <div className="row actions">
              <button
                id="reset"
                className="secondary"
                onClick={() => {
                  setStates(states.with(i, defaults(i)));
                  setQuery("");
                }}
              >
                <Icon name="reset" />
                Reset
              </button>
              <button
                id="save"
                className="primary"
                disabled={!data}
                onClick={() =>
                  persist(
                    [
                      {
                        i,
                        v,
                        name:
                          name +
                          " · " +
                          data[1] +
                          " · " +
                          new Date().toLocaleString("en-IN"),
                      },
                      ...saved,
                    ].slice(0, 50),
                    "Calculation saved",
                  )
                }
              >
                <Icon name="save" />
                Save
              </button>
            </div>
          </div>
          {planning && <PlanFrame key={i} />}
          <div className="grid">
            <form
              id="inputs"
              ref={form}
              autoComplete="off"
              className="card"
              onSubmit={(e) => e.preventDefault()}
            >
              {i >= 5 && (
                <div className="notice">
                  {notes[i - 5]}{" "}
                  <a rel="noreferrer" target="_blank" href={links[i - 5]}>
                    Source ↗
                  </a>
                </div>
              )}
              {groups.map(([heading, k, ...list], g) => (
                <Fragment key={g}>
                  {g > 0 && <hr />}
                  <h2>
                    <Icon name={k} />
                    {heading}
                  </h2>
                  {i === 5 && !g && (
                    <input
                      className="field"
                      style={{ width: "100%", marginTop: 16, fontSize: 14 }}
                      type="search"
                      form="separate-search"
                      placeholder="Find a category…"
                      aria-label="Search Amazon categories"
                      value={query}
                      onChange={(e) => {
                        const q = e.target.value;
                        setQuery(q);
                        if (q.trim())
                          change(
                            0,
                            String(
                              cats.findIndex(
                                (x, k) =>
                                  k === cats.length - 1 ||
                                  x
                                    .toLowerCase()
                                    .includes(q.toLowerCase().trim()),
                              ),
                            ),
                          );
                      }}
                    />
                  )}
                  <div className="fields">
                    {list.map(([label, type, u = "₹"]) => {
                      const j = pos++,
                        options = Array.isArray(type),
                        enabled = show(j);
                      const props = {
                        disabled: !enabled,
                        value: v[j],
                        onChange: (e) => change(j, e.target.value),
                      };
                      return (
                        <label
                          key={j}
                          className={options ? "full" : ""}
                          style={enabled ? undefined : { display: "none" }}
                          hidden={!enabled}
                        >
                          {label}
                          <span className="field">
                            {options ? (
                              <select {...props}>
                                {type.map((x, k) => (
                                  <option
                                    key={k}
                                    value={k}
                                    hidden={i === 5 && !j && !matches(k)}
                                  >
                                    {x}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <>
                                {u === "₹" && u}
                                <input
                                  {...props}
                                  required
                                  type="number"
                                  inputMode="decimal"
                                  {...limits(i, u)}
                                />
                                {u !== "₹" && u}
                              </>
                            )}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </Fragment>
              ))}
              <p className="note">
                Example values shown by default. Enter your actual costs and
                rates.
              </p>
            </form>
            <section
              id="results"
              className={"card" + (i >= 5 ? " market" : "")}
              aria-live="polite"
            >
              {data ? (
                <Results data={data} download={download} />
              ) : missing < 0 ? (
                <p id="msg" className="body">
                  {error}
                </p>
              ) : (
                <>
                  <div className="hero">
                    <h2>Rate needed</h2>
                    <p style={{ color: "white" }}>{fields[missing][0]}</p>
                  </div>
                  <div className="body">
                    <p>
                      {
                        [
                          "Enter the referral percentage for this category and price.",
                          "Use the commission percentage for this category in Seller Hub.",
                          "Enter your supplier panel shipping rate before GST.",
                        ][i - 5]
                      }
                    </p>
                    <button
                      id="locate"
                      className="secondary"
                      onClick={() => form.current.elements[missing].focus()}
                    >
                      Enter rate
                    </button>
                  </div>
                </>
              )}
            </section>
          </div>
          <details>
            <summary>
              <Icon name="help" />
              How does the {name} calculator work?
            </summary>
            <p id="method">{method}</p>
            <p>
              Use your own category rates and contract charges. Check applicable
              GST with the{" "}
              <a href="https://taxinformation.cbic.gov.in/" rel="noreferrer">
                CBIC tax portal
              </a>
              .
            </p>
          </details>
        </div>
      </div>
      <dialog ref={dialog}>
        <div className="row">
          <h2 id="modalTitle">{title}</h2>
          <button
            aria-label="Close"
            id="close"
            onClick={() => dialog.current.close()}
          >
            <Icon name="close" />
          </button>
        </div>
        <div id="content">
          {title === "How to use"
            ? method
            : !saved.length
              ? "No saved calculations yet."
              : saved.map((x, j) => (
                  <div key={j} className="row saved">
                    <button onClick={() => load(x, j)}>{x.name}</button>
                    <button
                      onClick={() =>
                        persist(
                          saved.filter((_, k) => k !== j),
                          "Saved calculations",
                        )
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}
        </div>
      </dialog>
    </>
  );
}
