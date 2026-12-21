export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="calculators.html">Seller calculators</a>
            {" / "}
            <span>GST Calculator</span>
          </div>
          <h1 className="pageTitle">GST Calculator</h1>
          <p className="pageLead">
            Add GST to a base price or extract tax from an inclusive price.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Add GST or separate it from a selling price</h2>
              <p>
                When a price already includes GST, multiplying the entire amount
                by the rate overstates the tax component. Divide the inclusive
                amount by one plus the percentage expressed as a decimal to find
                the taxable value. For an exclusive figure, multiply the base by
                the rate to find tax.
              </p>
              <h2 id="steps">How to use the GST Calculator</h2>
              <ol>
                <li id="step-1">
                  Choose whether the amount includes or excludes GST.
                </li>
                <li id="step-2">
                  Enter the amount and the percentage applicable to your item.
                </li>
                <li id="step-3">
                  Compare the taxable value, GST amount and total including GST.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                At an example rate of 18%, ₹1,000 before GST becomes ₹1,180.
                Entering ₹1,180 in inclusive mode returns the same ₹1,000
                taxable value and ₹180 tax.
              </p>
              <a
                href="https://taxinformation.cbic.gov.in/"
                rel="noreferrer"
                target="_blank"
              >
                CBIC tax information portal ↗
              </a>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does the tool choose a GST rate for my product?
                </summary>
                <p>
                  You provide the rate. Confirm the applicable classification
                  and rate before preparing an invoice.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Can I calculate an order with different GST rates?
                </summary>
                <p>
                  Calculate each rate group separately or use the GST invoice
                  generator to enter a rate on every line.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="gst-inclusive-pricing-invoices.html">
              GST-inclusive prices and invoices for online orders →
            </a>
          </div>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="profit-calculator.html"
                data-find="Seller calculators "
              >
                <div className="ctop">
                  <span className="badgeIcon b1">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3v18h18M7 15l5-6 4 3 5-7" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Profit Calculator</h3>
                <p>
                  Find per-unit profit, sales margin and return on investment.
                </p>
              </a>
              <a
                className="tile"
                href="selling-price.html"
                data-find="Seller calculators "
              >
                <div className="ctop">
                  <span className="badgeIcon b1">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3h9l10 10-9 9L3 12zM8 8h.1" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Selling Price Calculator</h3>
                <p>Set a target profit margin and see your break-even price.</p>
              </a>
              <a
                className="tile"
                href="shipping-calculator.html"
                data-find="Seller calculators "
              >
                <div className="ctop">
                  <span className="badgeIcon b1">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Shipping Calculator</h3>
                <p>Compare actual and volumetric weight to estimate freight.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
