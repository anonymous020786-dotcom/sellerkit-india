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
            <span>Shipping Label Maker</span>
          </div>
          <h1 className="pageTitle">Shipping Label Maker</h1>
          <p className="pageLead">
            Print 4 × 6 inch labels for prepaid and COD orders.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Prepare a label for a packed order</h2>
              <p>
                The 4 × 6 inch layout puts the tracking barcode, recipient
                address, PIN and payment instruction together. A separate return
                block gives the courier a destination if delivery fails.
              </p>
              <h2 id="steps">How to use the Shipping Label Maker</h2>
              <ol>
                <li id="step-1">
                  Enter the order reference, courier name, tracking ID and
                  packed weight in grams.
                </li>
                <li id="step-2">
                  Choose prepaid or COD and enter any balance to collect.
                </li>
                <li id="step-3">
                  Add recipient and return details. Check the PIN and scan a
                  test print.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For a ₹1,200 order with ₹300 already paid, enter ₹900 as the COD
                amount if that is the balance agreed with your courier.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does printing book a shipment?</summary>
                <p>
                  Book with your carrier first. Use the carrier-issued label
                  when its service requires one.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  How do I prevent the printed barcode from shrinking?
                </summary>
                <p>
                  Choose 4 × 6 inch media and print at actual size. Check the
                  margins on the first label.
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
