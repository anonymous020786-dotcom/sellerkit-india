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
            <span>{"Returns & RTO Calculator"}</span>
          </div>
          <h1 className="pageTitle">{"Returns & RTO Calculator"}</h1>
          <p className="pageLead">
            Estimate the impact of failed deliveries and customer returns.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>What a failed delivery costs</h2>
              <p>
                An RTO happens before delivery, while a customer return follows
                delivery. Applying both percentages to the full shipment count
                overstates returns. This tool estimates the number of orders
                kept by buyers and deducts the expenses that you cannot recover
                on the others.
              </p>
              <h2 id="steps">{"How to use the Returns & RTO Calculator"}</h2>
              <ol>
                <li id="step-1">
                  Complete the marketplace profit estimate for one successful
                  sale.
                </li>
                <li id="step-2">
                  Enter the shipped order count, RTO percentage and return
                  percentage of delivered orders.
                </li>
                <li id="step-3">
                  Enter each loss amount and review expected profit per
                  shipment.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Of 100 shipments, 10% RTO leaves 90 deliveries. A 5% return rate
                leaves 85.5 expected kept orders. At ₹200 profit per kept order,
                ₹90 per RTO and ₹150 per return, expected profit is ₹15,525.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why do I see half an order?</summary>
                <p>
                  The calculator shows an average across many batches. A single
                  batch will have whole orders.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Should I include the full product cost for every return?
                </summary>
                <p>
                  Include only the amount you expect to lose. If stock can be
                  resold, counting its entire purchase cost may overstate the
                  loss.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="reduce-rto-costs.html">
              How to calculate the cost of RTO and customer returns →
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
