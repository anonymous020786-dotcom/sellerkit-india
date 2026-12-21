export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="documents.html">{"Invoices & labels"}</a>
            {" / "}
            <span>SKU Generator</span>
          </div>
          <h1 className="pageTitle">SKU Generator</h1>
          <p className="pageLead">
            Build product codes from brand, colour and size variants.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Build a consistent SKU system</h2>
              <p>
                A SKU distinguishes variants that share a product name.
                Combining short brand, product, colour and size codes makes it
                easier to pick the correct unit and reconcile stock across
                channels.
              </p>
              <h2 id="steps">How to use the SKU Generator</h2>
              <ol>
                <li id="step-1">
                  Enter your brand prefix and product abbreviation.
                </li>
                <li id="step-2">
                  List distinct colours and sizes separated by commas, then
                  choose a separator and starting number.
                </li>
                <li id="step-3">
                  Check the combinations, export CSV or send short codes to the
                  barcode maker.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                IND and TEE with Blue and Red in sizes S, M and L produce six
                combinations. With hyphens and starting number 1, the first code
                is IND-TEE-BLUE-S-001.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Will the generator check existing inventory?</summary>
                <p>
                  It checks variants within the current inputs. Compare against
                  your existing catalogue before importing new codes.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Why can I export a SKU but not print it as a label?
                </summary>
                <p>
                  The barcode layout accepts up to 20 characters per code.
                  Shorten variant names or remove separators.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="sku-and-barcode-system.html">
              How to create SKUs and barcode labels for variants →
            </a>
          </div>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="gst-invoice.html"
                data-find="Invoices & labels tax pdf hsn sac billing"
              >
                <div className="ctop">
                  <span className="badgeIcon b2">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
                href="shipping-label.html"
                data-find="Invoices & labels awb courier address"
              >
                <div className="ctop">
                  <span className="badgeIcon b2">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
      </main>
    </>
  );
}
