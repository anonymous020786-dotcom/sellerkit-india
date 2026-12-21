import { createRoot, hydrateRoot } from "react-dom/client";
const { page, tool } = document.body.dataset;
async function boot() {
  if (!tool) {
    const pages = import.meta.glob("./interactive/*.jsx");
    const { default: Page } = await pages["./interactive/" + page + ".jsx"]();
    hydrateRoot(document.getElementById("page-root"), <Page />);
    return;
  }
  const load = {
    c: () => import("./tools/Calculator.jsx"),
    p: () => import("./tools/Calculator.jsx"),
    g: () => import("./tools/Generator.jsx"),
    d: () => import("./tools/Documents.jsx"),
    o: () => import("./tools/Store.jsx"),
  };
  const { default: Tool } = await load[tool[0]]();
  createRoot(document.getElementById("workspace")).render(
    <Tool index={Number(tool.slice(1))} planning={tool[0] === "p"} />,
  );
}
boot().catch((error) => {
  console.error(error);
  const target = document.getElementById("workspace");
  if (target)
    target.textContent = "Unable to load this tool. Please refresh the page.";
});
