export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="marketplaces.html">Marketplace tools</a>
            {" / "}
            <span>Meesho Profit Calculator</span>
          </div>
          <h1 className="pageTitle">Meesho Profit Calculator</h1>
          <p className="pageLead">
            Calculate your payout after logistics, packaging and tax.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>How to estimate your Meesho earnings</h2>
              <p>
                A zero commission rate still leaves delivery, tax and packing
                costs to cover. Compare a supplier-panel quote with the amount
                you expect to retain. The shipping mode lets you use a single
                quote or a regular half-kilogram tariff.
              </p>
              <h2 id="steps">How to use the Meesho Profit Calculator</h2>
              <ol>
                <li id="step-1">
                  Enter the seller price, purchase cost and applicable GST rate.
                </li>
                <li id="step-2">
                  Choose Exact quote or Per 500 g and enter your charges before
                  fee tax.
                </li>
                <li id="step-3">
                  Add packaging and other expenses, then check the profit per
                  unit.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                With a ₹40 first slab and ₹15 for each additional 500 g, a 510 g
                parcel costs ₹55 before tax. At an illustrative 18% fee GST,
                that becomes ₹64.90.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Should I include delivery paid only by the buyer?
                </summary>
                <p>
                  Leave buyer-only delivery outside the seller price. Enter the
                  freight actually borne by your business.
                </p>
              </details>
              <details id="question-2">
                <summary>What if my tariff varies by destination?</summary>
                <p>
                  Choose Exact quote for each destination. A constant extra-slab
                  rate can misstate a non-linear tariff.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="amazon-profit.html"
                data-find="Marketplace tools "
              >
                <div className="ctop">
                  <span className="badgeIcon ba">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M8 15q4 4 8 0" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Amazon India Profit Calculator</h3>
                <p>
                  Estimate Easy Ship charges, referral fees and profit after
                  GST.
                </p>
              </a>
              <a
                className="tile"
                href="flipkart-profit.html"
                data-find="Marketplace tools "
              >
                <div className="ctop">
                  <span className="badgeIcon bf">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M14 11h-4v7m0-4h3" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Flipkart Profit Calculator</h3>
                <p>
                  Compare shipping zones, collection fees and fulfilment costs.
                </p>
              </a>
              <a
                className="tile"
                href="compare-marketplaces.html"
                data-find="Marketplace tools "
              >
                <div className="ctop">
                  <span className="badgeIcon b0">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M4 7h16l-4-4m4 14H4l4 4" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Marketplace Comparison</h3>
                <p>Compare the same SKU on Amazon, Flipkart and Meesho.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
