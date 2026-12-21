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
            <span>GST Invoice Generator</span>
          </div>
          <h1 className="pageTitle">GST Invoice Generator</h1>
          <p className="pageLead">
            Prepare a domestic GST invoice with itemised taxes and an A4 PDF.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Prepare an invoice with item-level GST</h2>
              <p>
                An invoice can include products with different rates. The
                preview calculates taxable value and tax for each row. It
                compares the supplier GSTIN prefix with the place-of-supply code
                to choose the local split or IGST for ordinary domestic sales.
              </p>
              <h2 id="steps">How to use the GST Invoice Generator</h2>
              <ol>
                <li id="step-1">
                  Enter a unique invoice number, date, supplier and buyer
                  details.
                </li>
                <li id="step-2">
                  Enter the supply state, delivery address and item rows with
                  prices before tax.
                </li>
                <li id="step-3">
                  Check totals and tax treatment before downloading the A4 PDF.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Two units at ₹500 each give a taxable value of ₹1,000. At an
                illustrative 5% rate, a local CGST and SGST split is ₹25 each.
                The invoice total is ₹1,050.
              </p>
              <a
                href="https://cbic-gst.gov.in/gst-invoice-rules.html"
                rel="noreferrer"
                target="_blank"
              >
                CBIC invoice rules ↗
              </a>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>What does each item row need?</summary>
                <p>
                  Enter description, HSN or SAC, quantity, unit, price before
                  tax and GST percentage. Use a new line for each item.
                </p>
              </details>
              <details id="question-2">
                <summary>Can this issue a registered e-invoice?</summary>
                <p>
                  It creates a PDF without an IRN or digital signature. It does
                  not cover reverse charge or cess. Complete any required
                  registration through the appropriate service.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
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
