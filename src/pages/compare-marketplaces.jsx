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
            <span>Marketplace Comparison</span>
          </div>
          <h1 className="pageTitle">Marketplace Comparison</h1>
          <p className="pageLead">
            Compare the same SKU on Amazon, Flipkart and Meesho.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Compare the same product across channels</h2>
              <p>
                The comparison keeps the customer price, purchase cost, parcel
                measurements and taxes consistent. That makes it easier to see
                whether freight or commission explains a difference in profit.
                The result applies to the rates you entered for this particular
                order.
              </p>
              <h2 id="steps">How to use the Marketplace Comparison</h2>
              <ol>
                <li id="step-1">
                  Pick the starting marketplace and complete the product details
                  below the comparison.
                </li>
                <li id="step-2">
                  Set the Amazon tier, Flipkart zone and Meesho rate. Supply
                  missing commissions.
                </li>
                <li id="step-3">
                  Compare profit and margin, then export the table for your
                  records.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                With the sample ₹899 shirt and 450 g parcel, the Amazon estimate
                is ₹200.32 and local Flipkart is ₹209.78. Entering a ₹40 Meesho
                quote before fee GST gives ₹274.66 under the same assumptions.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why is there no winning marketplace?</summary>
                <p>
                  A missing rate or unsupported parcel weight leaves a row
                  incomplete. Resolve the message in that row before comparing
                  all three.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Can I use a different sale price for each site?
                </summary>
                <p>
                  This comparison holds the selling price constant. Use each
                  marketplace calculator separately for channel-specific prices.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="marketplace-profit-per-order.html">
              How to calculate profit per order on Indian marketplaces →
            </a>
          </div>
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
                href="meesho-profit.html"
                data-find="Marketplace tools "
              >
                <div className="ctop">
                  <span className="badgeIcon bm">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M8 18v-5q2-3 4 0v5m0-5q2-3 4 0v5" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Meesho Profit Calculator</h3>
                <p>Calculate your payout after logistics, packaging and tax.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
