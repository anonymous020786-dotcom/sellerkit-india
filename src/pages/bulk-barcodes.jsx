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
            <span>Bulk Barcode Generator</span>
          </div>
          <h1 className="pageTitle">Bulk Barcode Generator</h1>
          <p className="pageLead">
            Print Code 128, EAN-8 and EAN-13 labels on A4 sheets.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Turn product codes into printable labels</h2>
              <p>
                Code 128 can carry short internal stock references. EAN labels
                use fixed-length numeric identifiers with a check digit. A sheet
                holds 20 labels and the preview shows how many A4 pages you need
                for the batch.
              </p>
              <h2 id="steps">How to use the Bulk Barcode Generator</h2>
              <ol>
                <li id="step-1">Choose Code 128, EAN-13 or EAN-8.</li>
                <li id="step-2">
                  Paste one code per line. Add a comma and product name for a
                  caption.
                </li>
                <li id="step-3">
                  Enter copies per code, download the PDF and test one print at
                  actual size.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Five sizes in three colours give 15 SKU codes. Four copies of
                each produce 60 labels across three A4 pages.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why was my EAN rejected?</summary>
                <p>
                  Check the digit count and final check digit. A spreadsheet may
                  have removed a leading zero when it treated the code as a
                  number.
                </p>
              </details>
              <details id="question-2">
                <summary>How large can a print run be?</summary>
                <p>
                  Each batch supports up to 200 labels including copies. Divide
                  larger runs into smaller groups.
                </p>
              </details>
            </section>
          </article>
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
                href="sku-generator.html"
                data-find="Invoices & labels "
              >
                <div className="ctop">
                  <span className="badgeIcon b2">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>SKU Generator</h3>
                <p>Build product codes from brand, colour and size variants.</p>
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
