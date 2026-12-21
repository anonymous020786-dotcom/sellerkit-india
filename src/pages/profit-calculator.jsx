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
            <span>Profit Calculator</span>
          </div>
          <h1 className="pageTitle">Profit Calculator</h1>
          <p className="pageLead">
            Find per-unit profit, sales margin and return on investment.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Understand profit, margin and ROI</h2>
              <p>
                Net profit starts with the selling price less GST on the sale.
                The calculator then deducts product cost, packaging, commission,
                fixed fees, delivery and other expenses. Margin measures the
                share of revenue left over. ROI compares the same profit with
                the money spent.
              </p>
              <h2 id="steps">How to use the Profit Calculator</h2>
              <ol>
                <li id="step-1">
                  Enter the price paid by the buyer, product cost, GST rate and
                  packaging.
                </li>
                <li id="step-2">
                  Enter commission on the full selling price and the remaining
                  charges per unit.
                </li>
                <li id="step-3">
                  Review the breakdown and save a second scenario with a
                  different price.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For a ₹1,180 sale at 18% GST, the amount before GST is ₹1,000.
                If product cost and all expenses total ₹800, profit is ₹200.
                Margin is 16.95% of sales and ROI is 25%.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Where do I enter advertising spend?</summary>
                <p>
                  Divide the spend attributable to the product by the number of
                  units sold and include the per-unit amount in Other costs.
                </p>
              </details>
              <details id="question-2">
                <summary>Why is my settlement larger than my profit?</summary>
                <p>
                  The marketplace may pay you before you account for the
                  inventory, packaging or advertising you purchased yourself.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="gst-calculator.html"
                data-find="Seller calculators goods services tax"
              >
                <div className="ctop">
                  <span className="badgeIcon b1">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 4h6m-6 4h3" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>GST Calculator</h3>
                <p>
                  Add GST to a base price or extract tax from an inclusive
                  price.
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
