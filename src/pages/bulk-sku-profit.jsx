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
            <span>Bulk SKU Profit Checker</span>
          </div>
          <h1 className="pageTitle">Bulk SKU Profit Checker</h1>
          <p className="pageLead">
            Import CSV rows to find low-margin and loss-making products.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Check a catalogue before changing prices</h2>
              <p>
                A bulk comparison helps identify variants that lose money
                because of extra weight or a low selling price. Each row
                overrides the price, cost and weight while keeping category
                rules, dimensions and other charges common across the batch.
              </p>
              <h2 id="steps">How to use the Bulk SKU Profit Checker</h2>
              <ol>
                <li id="step-1">
                  Download the template and group products with the same fee
                  rules.
                </li>
                <li id="step-2">
                  Enter SKU, sale price, unit cost and weight in grams. Import
                  the file or paste the rows.
                </li>
                <li id="step-3">
                  Correct flagged rows and export the calculated results.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A row containing SHIRT-S,899,420,450 represents one unit selling
                for ₹899 with ₹420 cost and a 450 g packed weight. A second row
                at 550 g can reveal a higher shipping slab.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Is the total a sales forecast?</summary>
                <p>
                  It adds one unit of each valid row. Multiply each result by
                  expected sales volume separately for a forecast.
                </p>
              </details>
              <details id="question-2">
                <summary>How many products can I import?</summary>
                <p>
                  Use up to 1,000 rows per batch. Split larger catalogues and
                  keep amounts free of currency symbols and thousands
                  separators.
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
