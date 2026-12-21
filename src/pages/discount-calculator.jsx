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
            <span>Discount Calculator</span>
          </div>
          <h1 className="pageTitle">Discount Calculator</h1>
          <p className="pageLead">
            Check sale prices after a percentage discount and coupon.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Calculate the full value of a promotion</h2>
              <p>
                A coupon applied after a percentage discount increases the
                effective saving. This calculation shows the final customer
                price and combines both discounts into one percentage of MRP. It
                helps you compare offers with different advertised terms.
              </p>
              <h2 id="steps">How to use the Discount Calculator</h2>
              <ol>
                <li id="step-1">
                  Enter the original MRP and promotional discount percentage.
                </li>
                <li id="step-2">
                  Add the fixed coupon value in rupees or leave it at zero.
                </li>
                <li id="step-3">
                  Compare the effective discount with your planned offer and
                  check the final price against costs.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                On a ₹1,500 item, 20% off saves ₹300. A ₹100 coupon takes the
                price down to ₹1,100. The combined saving is ₹400, or 26.67%.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can the coupon exceed the discounted price?</summary>
                <p>
                  The calculator flags that amount. Reduce the coupon so that
                  the remaining price is zero or positive.
                </p>
              </details>
              <details id="question-2">
                <summary>Does the final price show my earnings?</summary>
                <p>
                  It shows what the customer pays. Use the profit calculator to
                  deduct GST, platform fees and product cost.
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
