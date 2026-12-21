import { useSearch } from "../useSearch.js";
export default function Page() {
  const search = useSearch(false);
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <span>{"Invoices & labels"}</span>
          </div>
          <div className="category">
            <h1>{"Invoices & labels"}</h1>
            <p>
              Create print-ready invoices, barcode sheets, SKU lists and courier
              labels.
            </p>
            <form className="searchbox" role="search" onSubmit={search.submit}>
              <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6" />
              </svg>
              <input
                id="search"
                onChange={search.change}
                type="search"
                placeholder="Search tools, e.g. GST invoice"
                autoComplete="off"
                aria-label="Search tools"
              />
              <button aria-label="Show results">
                <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="directory wrap" id="everything">
          <div className="dirHead">
            <h2>Browse tools</h2>
            <span id="count" aria-live="polite">
              4 tools
            </span>
          </div>
          <div className="filters">
            <a className="chip " href="index.html#everything">
              All tools
            </a>
            <a className="chip " href="marketplaces.html">
              Marketplace tools
            </a>
            <a className="chip " href="calculators.html">
              Seller calculators
            </a>
            <a
              className="chip active"
              aria-current="page"
              href="documents.html"
            >
              {"Invoices & labels"}
            </a>
            <a className="chip " href="store.html">
              Store management
            </a>
            <a className="chip " href="numbers.html">
              {"Numbers & identifiers"}
            </a>
            <a className="chip " href="addresses.html">
              {"Addresses & networks"}
            </a>
            <a className="chip " href="dates.html">
              {"Date & time"}
            </a>
            <a className="chip " href="developers.html">
              Developer tools
            </a>
            <a className="chip " href="generators.html">
              All generators
            </a>
          </div>
          <div>
            <section className="group">
              <div className="toolGrid">
                <a
                  className="tile"
                  href="gst-invoice.html"
                  data-find="Invoices & labels tax pdf hsn sac billing"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 4h6m-6 4h3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>GST Invoice Generator</h3>
                  <p>
                    Prepare a domestic GST invoice with itemised taxes and an A4
                    PDF.
                  </p>
                </a>
                <a
                  className="tile"
                  href="bulk-barcodes.html"
                  data-find="Invoices & labels code128 barcode sticker ean8 ean13"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5v14M7 5v14M10 5v14M15 5v14M17 5v14M21 5v14" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Bulk Barcode Generator</h3>
                  <p>Print Code 128, EAN-8 and EAN-13 labels on A4 sheets.</p>
                </a>
                <a
                  className="tile"
                  href="sku-generator.html"
                  data-find="Invoices & labels "
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>SKU Generator</h3>
                  <p>
                    Build product codes from brand, colour and size variants.
                  </p>
                </a>
                <a
                  className="tile"
                  href="shipping-label.html"
                  data-find="Invoices & labels awb courier address"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Shipping Label Maker</h3>
                  <p>Print 4 × 6 inch labels for prepaid and COD orders.</p>
                </a>
              </div>
            </section>
          </div>
          <p className="empty" hidden>
            {"No matching tools. "}
            <a href="index.html#search">Search all 47 tools →</a>
          </p>
        </div>
      </main>
    </>
  );
}
