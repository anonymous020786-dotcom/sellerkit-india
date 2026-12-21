import { build } from "vite";
import fs from "node:fs/promises";
const config = {
  configFile: false,
  base: "./",
  esbuild: { jsx: "automatic" },
  logLevel: "warn",
};
await build({
  ...config,
  publicDir: "static",
  build: {
    outDir: "dist",
    rollupOptions: {
      input: "src/client.jsx",
      output: { entryFileNames: "app.js" },
    },
  },
});
await build({
  ...config,
  publicDir: false,
  build: {
    ssr: "src/server.jsx",
    outDir: ".ssr",
    rollupOptions: { output: { entryFileNames: "server.mjs" } },
  },
});
const { render } = await import("../.ssr/server.mjs");
const pages = render();
for (const [id, html] of Object.entries(pages))
  await fs.writeFile("dist/" + id + ".html", html);
await fs.copyFile("THIRD_PARTY_NOTICES.md", "dist/THIRD_PARTY_NOTICES.txt");
console.log("Rendered " + Object.keys(pages).length + " React pages");
