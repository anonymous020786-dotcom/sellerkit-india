import { todayIN } from "./common.js";
const types = [
  "EAN",
  "ISBN",
  "ASIN",
  "IMEI",
  "Number",
  "Fixed-length number",
  "Float number",
  "Prime number",
  "PIN",
  "WPS PIN",
  "Address",
  "City address",
  "Coin address",
  "IP address",
  "My public IP",
  "MAC address",
  "MAC vendor lookup",
  "Date",
  "Date and time",
  "Time",
  "Hex string",
  "Secret key (64 bytes)",
  "Password",
  "htpasswd",
  "Base64",
  "Bytes",
  "Hash",
  "UUID",
];
const pick = (n) => {
  let a = new Uint32Array(1),
    max = 4294967296 - (4294967296 % n);
  do crypto.getRandomValues(a);
  while (a[0] >= max);
  return a[0] % n;
};
const randomBytes = (n) => crypto.getRandomValues(new Uint8Array(n)),
  hex = (a) => Array.from(a, (b) => b.toString(16).padStart(2, "0")).join(""),
  chars = (n, set = "0123456789") =>
    Array.from({ length: n }, () => set[pick(set.length)]).join(""),
  b64 = (a) => btoa(String.fromCharCode(...a)),
  digest = async (a, k = "SHA-256") =>
    new Uint8Array(await crypto.subtle.digest(k, a));
const gtin = (s) =>
  s +
  ((10 -
    ([...s].reverse().reduce((a, b, i) => a + b * (i % 2 ? 1 : 3), 0) % 10)) %
    10);
const luhn = (s) =>
  s +
  ((10 -
    ([...s]
      .reverse()
      .reduce(
        (a, b, i) => a + (i % 2 ? +b : 2 * b > 9 ? 2 * b - 9 : 2 * b),
        0,
      ) %
      10)) %
    10);
async function generateOne(i, n, arg, opt) {
  let s;
  switch (i) {
    case 0:
      return gtin(chars(opt ? 7 : 12));
    case 1:
      if (!opt) return gtin("978" + chars(9));
      s = chars(9);
      let d =
        (11 - ([...s].reduce((a, b, j) => a + b * (10 - j), 0) % 11)) % 11;
      return s + (d === 10 ? "X" : d);
    case 2:
      return "B0" + chars(8, "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789");
    case 3:
      return luhn(chars(14));
    case 4:
      return String(pick(1000000));
    case 5:
      return pick(9) + 1 + chars(n - 1);
    case 6:
      return (pick(1000000) / 10000).toFixed(4);
    case 7:
      for (;;) {
        let p = pick(49000) + 1000,
          j = 2;
        while (j * j <= p && p % j) j++;
        if (j * j > p) return String(p);
      }
    case 8:
      return chars(n);
    case 9:
      s = chars(7);
      return (
        s +
        ((10 - ([...s].reduce((a, b, j) => a + b * (j % 2 ? 1 : 3), 0) % 10)) %
          10)
      );
    case 13:
      return opt
        ? "2001:db8::" + hex(randomBytes(2))
        : "192.0.2." + (1 + pick(254));
  }
}
const geo = [
  ["Mumbai", "Maharashtra", "India", "400001", "18.94, 72.84"],
  ["Delhi", "Delhi", "India", "110001", "28.63, 77.22"],
  ["Bengaluru", "Karnataka", "India", "560001", "12.97, 77.59"],
  ["Jaipur", "Rajasthan", "India", "302001", "26.91, 75.79"],
  ["Hyderabad", "Telangana", "India", "500001", "17.39, 78.49"],
  ["Chennai", "Tamil Nadu", "India", "600001", "13.08, 80.27"],
  ["Kolkata", "West Bengal", "India", "700001", "22.57, 88.36"],
  ["Pune", "Maharashtra", "India", "411001", "18.52, 73.86"],
  ["Ahmedabad", "Gujarat", "India", "380001", "23.02, 72.57"],
  ["Kochi", "Kerala", "India", "682001", "9.97, 76.24"],
  ["Lucknow", "Uttar Pradesh", "India", "226001", "26.85, 80.95"],
  ["Guwahati", "Assam", "India", "781001", "26.18, 91.75"],
  ["London", "England", "UK", "SW1A 1AA", "51.51, -0.13"],
  ["Manchester", "England", "UK", "M1 1AE", "53.48, -2.24"],
  ["New York", "NY", "USA", "10001", "40.71, -74.01"],
  ["Seattle", "WA", "USA", "98101", "47.61, -122.33"],
  ["Toronto", "Ontario", "Canada", "M5V 1J1", "43.65, -79.38"],
  ["Sydney", "NSW", "Australia", "2000", "-33.87, 151.21"],
  ["Berlin", "Berlin", "Germany", "10115", "52.52, 13.40"],
  ["Paris", "Île-de-France", "France", "75001", "48.86, 2.35"],
  ["Tokyo", "Tokyo", "Japan", "100-0001", "35.68, 139.69"],
];
let registry, ouiKeys;
async function vendorData() {
  if (!registry) {
    const [{ vendorZip }, fflate] = await Promise.all([
      import("./registry.js"),
      import("fflate"),
    ]);
    registry = JSON.parse(
      fflate.strFromU8(
        fflate.decompressSync(
          Uint8Array.from(atob(vendorZip), (c) => c.charCodeAt(0)),
        ),
      ),
    );
    ouiKeys = Object.keys(registry);
  }
}
const fmtDate = [
  "YYYY-MM-DD",
  "DD/MM/YYYY",
  "MM/DD/YYYY",
  "DD.MM.YYYY",
  "D.M.YYYY",
  "D Month YYYY",
  "D. Month YYYY",
  "Month D, YYYY",
  "Day, D. Month YYYY",
  "Day (short), D. Month YYYY",
  "Day (short), D Mon YYYY",
];
const digests = [
  "SHA-256",
  "SHA-384",
  "SHA-512",
  "SHA-1",
  "SHA-224",
  "MD5",
  "RIPEMD-160",
  "CRC-32",
  "Adler-32",
  "CRC-16 Modbus",
  "CRC-16 XModem",
];
const configs = [
  [["Format", ["EAN-13", "EAN-8"]]],
  [["Format", ["ISBN-13", "ISBN-10"]]],
  [],
  [],
  [
    ["Minimum", 1],
    ["Maximum", 1000],
  ],
  [["Digits", 10, 1, 128]],
  [
    ["Minimum", 0],
    ["Maximum", 100],
    ["Decimal places", 2, 0, 6],
  ],
  [
    ["Minimum", 2, 2, 1000000],
    ["Maximum", 1000, 2, 1000000],
  ],
  [["Digits", 4, 4, 12]],
  [["Length", ["8 digits", "10 digits (sample)"]]],
  ...[0, 1].map(() => [
    [
      "Country",
      ["India", "Worldwide", ...new Set(geo.slice(12).map((r) => r[2]))],
    ],
    ["Coordinates", ["Hide", "Include"]],
  ]),
  [["Network", ["Bitcoin testnet", "Litecoin testnet (P2SH)"]]],
  [
    [
      "Format",
      [
        "IPv4",
        "IPv4 private",
        "IPv4 public format",
        "IPv6",
        "IPv4 documentation",
        "IPv6 documentation",
      ],
    ],
  ],
  [],
  [
    ["Vendor", ["Locally administered", "Random IEEE prefix", "Choose vendor"]],
    ["Divider", ["Colon", "Hyphen", "Dot", "Space", "None"]],
    ["Vendor name or OUI", "", "search"],
  ],
  [["MAC address or prefix", "00:50:56", "text"]],
  [
    ["Format", fmtDate],
    ["Period", ["Either", "Past", "Future"]],
  ],
  [
    ["Format", fmtDate],
    ["Period", ["Either", "Past", "Future"]],
    ["Clock", ["24 hour", "12 hour"]],
    ["Seconds", ["Show", "Hide"]],
  ],
  [
    ["From", "00:00", "time"],
    ["To", "23:59", "time"],
    ["Clock", ["24 hour", "12 hour"]],
    ["Seconds", ["Show", "Hide"]],
  ],
  [
    ["Characters", 20, 1, 256],
    ["Case", ["Lowercase", "Uppercase"]],
  ],
  [["Output", ["Hex", "Base64"]]],
  [
    ["Length", 20, 4, 128],
    ["Character types", "", "checks"],
  ],
  [
    ["Username", "seller", "text"],
    ["Password", "", "password"],
  ],
  [
    ["Bytes", 24, 1, 256],
    ["Encoding", ["Standard", "URL safe"]],
    ["Text (optional)", "", "text"],
  ],
  [
    ["Bytes", 8, 1, 128],
    ["Base", ["Hexadecimal", "Decimal", "Octal", "Binary"]],
  ],
  [
    ["Algorithm", digests],
    ["Text to hash", "", "text"],
  ],
  [
    ["Version", ["4 • Random", "3 • Name / MD5", "5 • Name / SHA-1"]],
    ["Name (optional)", "", "text"],
    ["Namespace", ["DNS", "URL", "OID", "X.500"]],
  ],
];
export const noteFor = (i) =>
  ({
    9: "Ten-digit samples are random test numbers.",
    10: "Fictional streets with sample locality data. Do not use for delivery.",
    11: "Sample city records from a curated list.",
    12: "Synthetic test network addresses only. No private keys are created. Never send funds.",
    13: "Public-format samples may belong to real networks. Use documentation ranges for examples.",
    14: "Get my IP sends a request to ipify only when clicked. The service sees your public IP.",
    15: "Use generated MACs as samples only. Vendor mode uses IEEE MA-L prefixes.",
    16: "Offline IEEE MA-L snapshot • 40751 vendor prefixes. Smaller assignments may be missing.",
    21: "Keep secret keys private. This page does not save generated keys.",
    22: "For sensitive accounts choose a long password and store it securely.",
    23: "Apache bcrypt, cost 12. Maximum 72 UTF-8 bytes. Input is processed locally.",
    24: "Leave text empty to generate random bytes.",
    26: "Hashes the exact UTF-8 text, including blank input. Legacy digests are for compatibility.",
    27: "Versions 3 and 5 give a repeatable UUID for a namespace and name. Leave the name blank for random input.",
  })[i] ||
  (i <= 3
    ? "Test identifiers only. A valid format does not register a product."
    : "Results stay in this tab until you change tools.");
export { types, configs };
export async function createGenerator(i, inputs, checks) {
  const gv = (j) => String(inputs[j]),
    gn = (j) => Number(gv(j)),
    gi = (j) => configs[i][j][1].indexOf(gv(j));
  if (i === 15 || i === 16) await vendorData();
  const bcrypt = i === 23 ? (await import("bcryptjs")).default : null,
    CryptoJS =
      i === 26 || i === 27 ? (await import("crypto-js")).default : null;
  function prepareGen(i) {
    const ok = (x, msg) => {
      if (!x) throw Error(msg);
    };
    if ([4, 6, 7].includes(i)) {
      const a = gn(0),
        b = gn(1);
      ok(b >= a, "Maximum must be at least the minimum.");
      if (i === 7) {
        let mark = new Uint8Array(b + 1),
          pool = [];
        for (let p = 2; p <= b; p++)
          if (!mark[p]) {
            if (p >= a) pool.push(p);
            for (let k = p * p; k <= b; k += p) mark[k] = 1;
          }
        ok(pool.length, "No primes in this range.");
        return () => String(pool[pick(pool.length)]);
      }
      let places = i === 6 ? gn(2) : 0,
        scale = 10 ** places,
        lo = Math.ceil(a * scale - 1e-6),
        hi = Math.floor(b * scale + 1e-6);
      ok(hi >= lo, "Increase decimal places or widen the range.");
      return () => {
        let span = hi - lo + 1;
        return (
          (lo +
            (span <= 4294967296
              ? pick(span)
              : Math.floor(
                  ((pick(67108864) * 134217728 + pick(134217728)) /
                    9007199254740992) *
                    span,
                ))) /
          scale
        ).toFixed(places);
      };
    }

    if (i === 15 && gi(0) === 2) {
      let q = gv(2).trim().toLowerCase(),
        pool = ouiKeys.filter(
          (k) =>
            registry[k].toLowerCase().includes(q) ||
            k.toLowerCase().startsWith(q.replace(/[:. -]/g, "")),
        );
      ok(q && pool.length, "Enter a matching vendor name or prefix.");
      return () => mac(pool[pick(pool.length)]);
    }
    if (i === 22) {
      let pools = [
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        "abcdefghijklmnopqrstuvwxyz",
        "0123456789",
        "!@#$%^&*()-_+=?",
      ].filter((_, k) => checks[k]);
      ok(pools.length, "Select at least one character type.");
      return () => {
        let a = [
          ...pools.map((p) => chars(1, p)),
          ...chars(gn(0) - pools.length, pools.join("")),
        ];
        for (let j = a.length - 1; j; j--) {
          let k = pick(j + 1);
          [a[j], a[k]] = [a[k], a[j]];
        }
        return a.join("");
      };
    }
    return () => makeValue(i);
  }
  function mac(prefix) {
    return (prefix + hex(randomBytes(3)))
      .toUpperCase()
      .match(/../g)
      .join([":", "-", ".", " ", ""][gi(1)]);
  }
  function formatRandomTime(t) {
    let h = Math.floor(t / 3600),
      pad = (n) => String(n).padStart(2, "0");
    return (
      pad(gi(2) ? h % 12 || 12 : h) +
      ":" +
      pad(Math.floor(t / 60) % 60) +
      (gi(3) ? "" : ":" + pad(t % 60)) +
      (gi(2) ? (h < 12 ? " AM" : " PM") : "")
    );
  }
  async function makeValue(i) {
    const encode = (s) => new TextEncoder().encode(s);
    switch (i) {
      case 0:
      case 1:
        return generateOne(i, 0, "", gi(0));
      case 2:
      case 3:
        return generateOne(i);
      case 5:
      case 8:
        return generateOne(i, gn(0));
      case 9:
        return gi(0) ? chars(10) : generateOne(9);
      case 10:
      case 11: {
        let pool = geo.filter((r) => gi(0) === 1 || r[2] === gv(0)),
          [city, state, country, zip, loc] = pool[pick(pool.length)];
        return (
          (i === 10
            ? 1 +
              pick(999) +
              " Sample " +
              ["Lane", "Road", "Street", "Avenue"][pick(4)] +
              ", "
            : "") +
          [city, state, zip, country].join(", ") +
          (gi(1) ? " (" + loc + ")" : "")
        );
      }
      case 12: {
        let a = Uint8Array.of(gi(0) ? 58 : 111, ...randomBytes(20)),
          check = (await digest(await digest(a))).slice(0, 4),
          v = BigInt("0x" + hex([...a, ...check])),
          s = "";
        while (v) {
          s =
            "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"[
              Number(v % 58n)
            ] + s;
          v /= 58n;
        }
        return s;
      }
      case 13: {
        if (gi(0) >= 4) return generateOne(13, 0, "", gi(0) - 4);
        if (gi(0) === 3) return hex(randomBytes(16)).match(/..../g).join(":");
        if (gi(0) === 1)
          return (
            ["10." + pick(256), "172." + (16 + pick(16)), "192.168"][pick(3)] +
            "." +
            pick(256) +
            "." +
            (pick(254) + 1)
          );
        if (!gi(0)) return randomBytes(4).join(".");
        let a;
        do a = pick(223) + 1;
        while ([10, 100, 127, 169, 172, 192, 198, 203].includes(a));
        return a + "." + pick(256) + "." + pick(256) + "." + (pick(254) + 1);
      }
      case 14: {
        const res = await fetch("https://api64.ipify.org?format=json", {
          credentials: "omit",
          referrerPolicy: "no-referrer",
          signal: AbortSignal.timeout(9000),
        });
        let { ip } = await res.json();
        if (!/^[.a-fA-F0-9:]+$/.test(ip)) throw Error("Invalid IP response.");
        return ip;
      }
      case 15:
        return mac(
          gi(0) ? ouiKeys[pick(ouiKeys.length)] : "02" + hex(randomBytes(2)),
        );
      case 16: {
        let prefix = gv(0)
          .replace(/[. :-]/g, "")
          .toUpperCase();
        if (!/^[A-F0-9]{6}([A-F0-9]{6})?$/.test(prefix))
          throw Error("Enter 6 or 12 hexadecimal digits.");
        return (
          registry[prefix.slice(0, 6)] ||
          "No MA-L assignment found for this prefix."
        );
      }
      case 17:
      case 18: {
        let date = new Date(
            Date.parse(todayIN()) +
              (gi(1) === 1 ? -1 : gi(1) === 2 ? 1 : pick(2) ? 1 : -1) *
                (pick(3652) + 1) *
                86400000,
          ),
          [y, m, d] = date.toISOString().slice(0, 10).split("-"),
          f = (k, v) =>
            date.toLocaleDateString("en-US", { [k]: v, timeZone: "UTC" }),
          month = f("month", "long"),
          day = f("weekday", "long");
        return (
          [
            y + "-" + m + "-" + d,
            d + "/" + m + "/" + y,
            m + "/" + d + "/" + y,
            d + "." + m + "." + y,
            +d + "." + +m + "." + y,
            +d + " " + month + " " + y,
            +d + ". " + month + " " + y,
            month + " " + +d + ", " + y,
            day + ", " + +d + ". " + month + " " + y,
            day.slice(0, 3) + ", " + +d + ". " + month + " " + y,
            day.slice(0, 3) + ", " + +d + " " + month.slice(0, 3) + " " + y,
          ][gi(0)] + (i === 18 ? " " + formatRandomTime(pick(86400)) : "")
        );
      }
      case 19: {
        let a = Date.parse("1970-01-01T" + gv(0) + "Z") / 1000,
          b = Date.parse("1970-01-01T" + gv(1) + "Z") / 1000;
        if (a > b) throw Error("Choose an end time after the start.");
        return formatRandomTime(a + pick(b - a + 60));
      }
      case 20: {
        let s = hex(randomBytes(Math.ceil(gn(0) / 2))).slice(0, gn(0));
        return gi(1) ? s.toUpperCase() : s;
      }
      case 21:
        return gi(0) ? b64(randomBytes(64)) : hex(randomBytes(64));
      case 23: {
        if (!/^[a-zA-Z0-9._-]{1,64}$/.test(gv(0)) || encode(gv(1)).length > 72)
          throw Error(
            "Use a simple username and a password up to 72 UTF-8 bytes.",
          );
        let u = gv(0),
          p = gv(1);
        return (
          u + ":" + (await bcrypt.hash(p, 12)).replace(/^\$2[ab]\$/, "$2y$")
        );
      }
      case 24: {
        let b = b64(gv(2) ? encode(gv(2)) : randomBytes(gn(0)));
        return gi(1)
          ? b.replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "")
          : b;
      }
      case 25: {
        let t = gi(1);
        return [...randomBytes(gn(0))]
          .map((n) =>
            n.toString([16, 10, 8, 2][t]).padStart([2, 1, 3, 8][t], "0"),
          )
          .join(" ");
      }
      case 26: {
        let s = gv(1),
          a = encode(s),
          k = gi(0);
        if (k < 4) return hex(await digest(a, gv(0)));
        if (k < 7)
          return CryptoJS[["SHA224", "MD5", "RIPEMD160"][k - 4]](s).toString();
        let crc = k === 7 ? -1 : k === 9 ? 65535 : 0,
          x = 1,
          y = 0;
        for (let b of a) {
          if (k === 8) {
            x = (x + b) % 65521;
            y = (y + x) % 65521;
            continue;
          }
          crc ^= k === 10 ? b << 8 : b;
          for (let j = 0; j < 8; j++)
            crc =
              k === 10
                ? ((crc << 1) ^ (crc & 32768 ? 4129 : 0)) & 65535
                : (crc >>> 1) ^ (crc & 1 ? (k === 7 ? 0xedb88320 : 0xa001) : 0);
        }
        return ((k === 8 ? y * 65536 + x : k === 7 ? ~crc : crc) >>> 0)
          .toString(16)
          .padStart(k > 8 ? 4 : 8, "0");
      }
      case 27: {
        if (!gi(0)) return crypto.randomUUID();
        let ns =
            "6ba7b81" +
            ["0", "1", "2", "4"][gi(2)] +
            "9dad11d180b400c04fd430c8",
          payload = ns + hex(encode(gv(1) || crypto.randomUUID())),
          version = gi(0) === 1 ? 3 : 5;
        let hash = CryptoJS[version === 3 ? "MD5" : "SHA1"](
          CryptoJS.enc.Hex.parse(payload),
        )
          .toString()
          .slice(0, 32)
          .split("");
        hash[12] = version;
        hash[16] = ((parseInt(hash[16], 16) & 3) | 8).toString(16);
        return hash
          .join("")
          .replace(/^(........)(....)(....)(....)/, "$1-$2-$3-$4-");
      }
    }
  }
  return prepareGen(i);
}
