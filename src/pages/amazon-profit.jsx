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
            <span>Amazon India Profit Calculator</span>
          </div>
          <h1 className="pageTitle">Amazon India Profit Calculator</h1>
          <p className="pageLead">
            Estimate Easy Ship charges, referral fees and profit after GST.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Which Amazon fees affect your margin?</h2>
              <p>
                A change in selling price can move an item into another
                closing-fee or referral band. Compare prices on either side of a
                threshold before setting a discount. The calculation separates
                the product cost, delivery charge and GST on fees so you can
                compare each line with your settlement.
              </p>
              <h2 id="steps">How to use the Amazon India Profit Calculator</h2>
              <ol>
                <li id="step-1">
                  Choose the Amazon category and enter the customer price
                  including GST.
                </li>
                <li id="step-2">
                  Add the packed dimensions, weight and Easy Ship tier. Check
                  the fee GST treatment.
                </li>
                <li id="step-3">
                  Compare net profit per unit at two proposed prices and export
                  the breakdown.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For a shirt priced at ₹899 with 18% GST, ₹420 product cost and
                ₹20 packaging, the sample Standard tier charges ₹48 closing and
                ₹55 shipping for 450 g. Including ₹18.54 fee GST leaves ₹200.32.
              </p>
              <a
                href="https://sell.amazon.in/fees-and-pricing"
                rel="noreferrer"
                target="_blank"
              >
                Amazon India fee schedule ↗
              </a>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does this cover Fulfilment by Amazon?</summary>
                <p>
                  The model uses Easy Ship for standard parcels. Storage and
                  fulfilment-centre fees need a separate estimate.
                </p>
              </details>
              <details id="question-2">
                <summary>Why can profit fall after a price increase?</summary>
                <p>
                  The new price may trigger a higher referral percentage or
                  closing fee. Compare both fee lines before assuming that the
                  full increase becomes profit.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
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
