import test from "node:test";
import assert from "node:assert/strict";
import { tools } from "../src/tools/rates.js";
import { configs, createGenerator } from "../src/tools/generate.js";
import { createStore } from "../src/tools/store.js";
import { unzipSync } from "fflate";

test("all eight calculators return a breakdown with valid example inputs", () => {
  assert.equal(tools.length, 8);
  tools.forEach(([name, , , groups, calculate], i) => {
    const v = groups.flatMap((g) =>
      g.slice(2).map((f) => (Array.isArray(f[1]) ? 0 : +f[1])),
    );
    if (i === 7) v[10] = 60;
    const result = calculate(v);
    assert.ok(result[7].length, name);
    assert.ok(
      result[7].every((r) => Number.isFinite(r[1])),
      name,
    );
    if (i === 5) assert.equal(result[1], "₹200.32");
  });
});
test("stock, delivered sales, workbook and stale tab protection", () => {
  let saved = null;
  const storage = {
    getItem: () => saved,
    setItem: (key, json) => {
      saved = json;
    },
  };
  const store = createStore(storage),
    other = createStore(storage);
  store.commit({
    items: [["SHIRT", "Test", 10, 150, 5]],
    orders: [
      [
        "A1",
        "2026-12-20",
        "Direct",
        "SHIRT",
        6,
        300,
        150,
        100,
        "Delivered",
        "",
        "2026-12-20",
      ],
    ],
  });
  assert.deepEqual(store.report(2).rows[0].slice(-2), [4, "Low"]);
  assert.deepEqual(store.report(3).rows, [
    ["2026-12-20", 1, 6, 1800, 900, 100, 800],
  ]);
  assert.ok(unzipSync(store.storeExcel())["xl/worksheets/sheet4.xml"]);
  assert.throws(() => other.commit({ items: [], orders: [] }), /another tab/);
  assert.deepEqual(createStore(storage).data, store.data);
});
test("all 28 generators, including a simulated IP service", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) => {
    assert.equal(url, "https://api64.ipify.org?format=json");
    return { json: async () => ({ ip: "192.0.2.1" }) };
  });
  assert.equal(configs.length, 28);
  for (const [i, fields] of configs.entries()) {
    const values = fields.map(([, v]) => (Array.isArray(v) ? v[0] : v));
    if (i === 23) values[1] = "test fixture";
    const generate = await createGenerator(i, values, [true, true, true, true]);
    const result = await generate();
    assert.ok(String(result).length && result !== undefined, "generator " + i);
    if (i === 14) assert.equal(result, "192.0.2.1");
    if (i === 0) assert.match(result, /^\d{13}$/);
  }
});
