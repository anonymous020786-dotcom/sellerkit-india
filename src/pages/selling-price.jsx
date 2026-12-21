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
            <span>Selling Price Calculator</span>
          </div>
          <h1 className="pageTitle">Selling Price Calculator</h1>
          <p className="pageLead">
            Set a target profit margin and see your break-even price.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Set a selling price that covers costs</h2>
              <p>
                Percentage fees grow with the sale price, so adding a flat
                markup to cost can miss the target margin. The calculator
                reserves a share of each rupee for GST, commission and profit,
                then divides fixed costs by the remaining share.
              </p>
              <h2 id="steps">How to use the Selling Price Calculator</h2>
              <ol>
                <li id="step-1">
                  Enter product, packing and delivery costs for one unit.
                </li>
                <li id="step-2">
                  Choose the target margin on the full price and enter GST,
                  commission and fixed charges.
                </li>
                <li id="step-3">
                  Compare the suggested price with break-even before running an
                  offer.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                With ₹700 in total fixed costs, 10% commission, zero GST for
                illustration and a 20% target margin, 70% remains for costs. The
                target price is ₹1,000 and break-even is ₹777.78.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why is the suggested price rounded up?</summary>
                <p>
                  The next paisa keeps the rounded selling price from falling
                  below the calculated target.
                </p>
              </details>
              <details id="question-2">
                <summary>Why is my target unavailable?</summary>
                <p>
                  If tax, commission and margin consume all the revenue, no
                  positive share remains for costs. Lower the target or review
                  your charges.
                </p>
              </details>
            </section>
          </article>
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
