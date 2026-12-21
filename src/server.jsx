import { renderToString, renderToStaticMarkup } from "react-dom/server";
import metadata from "./metadata.json";
import chrome from "./chrome.jsx";
const pages = import.meta.glob(["./pages/*.jsx", "./interactive/*.jsx"], {
  eager: true,
  import: "default",
});
export function render() {
  return Object.fromEntries(
    Object.entries(metadata).map(
      ([id, { head, tool, interactive, layout }]) => {
        const [Header, Footer] = layout.map((n) => chrome[n]);
        const Page =
          pages[
            "./" + (interactive ? "interactive" : "pages") + "/" + id + ".jsx"
          ];
        const main = renderToString(<Page />);
        return [
          id,
          '<!doctype html><html lang="en-IN"><head>' +
            head +
            '</head><body id="top" data-tool="' +
            tool +
            '" data-page="' +
            id +
            '">' +
            renderToStaticMarkup(<Header />) +
            (interactive ? '<div id="page-root">' + main + "</div>" : main) +
            renderToStaticMarkup(<Footer />) +
            (tool || interactive
              ? '<script type="module" src="./app.js"></script>'
              : "") +
            "</body></html>",
        ];
      },
    ),
  );
}
