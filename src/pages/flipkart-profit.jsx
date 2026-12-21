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
            <span>Flipkart Profit Calculator</span>
          </div>
          <h1 className="pageTitle">Flipkart Profit Calculator</h1>
          <p className="pageLead">
            Compare shipping zones, collection fees and fulfilment costs.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>How delivery zones change Flipkart profit</h2>
              <p>
                A local order and a national order for the same SKU can produce
                different returns. This estimate separates freight from
                collection charges, the fixed fee and the category commission.
                It uses the published standard bands and your selected
                fulfilment arrangement.
              </p>
              <h2 id="steps">How to use the Flipkart Profit Calculator</h2>
              <ol>
                <li id="step-1">
                  Enter a tax-inclusive price, cost and packed weight.
                </li>
                <li id="step-2">
                  Choose the delivery zone and fulfilment type. Enter your
                  category commission when prompted.
                </li>
                <li id="step-3">
                  Compare the shipping and total fees for local and national
                  delivery.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For a 450 g non-FBF shipment at ₹899, the sample card charges
                ₹47 locally and ₹68 nationally. With 18% unrecovered GST on
                fees, the national order earns ₹24.78 less.
              </p>
              <a
                href="https://seller.flipkart.com/fees-and-commission"
                rel="noreferrer"
                target="_blank"
              >
                Flipkart fees and commission ↗
              </a>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>What happens at ₹1,000?</summary>
                <p>
                  The automatic commission exemption in this model applies below
                  ₹1,000. At ₹1,000 or above, enter the applicable percentage
                  from Seller Hub.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I estimate a 6 kg shipment?</summary>
                <p>
                  The built-in shipping table stops at 5 kg. Use a seller quote
                  and enter it in the general profit calculator for a heavier
                  parcel.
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
