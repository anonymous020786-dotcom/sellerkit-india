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
            <span>Shipping Calculator</span>
          </div>
          <h1 className="pageTitle">Shipping Calculator</h1>
          <p className="pageLead">
            Compare actual and volumetric weight to estimate freight.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>How couriers calculate billable weight</h2>
              <p>
                A light but large parcel can cost more to ship than its scale
                weight suggests. The calculator compares gross weight with
                parcel volume divided by your courier divisor. It rounds the
                higher weight up to a complete billing slab.
              </p>
              <h2 id="steps">How to use the Shipping Calculator</h2>
              <ol>
                <li id="step-1">
                  Measure the packed length, width and height in centimetres and
                  weigh the parcel in kilograms.
                </li>
                <li id="step-2">
                  Enter the divisor, slab size, flat rate per slab and any
                  extras.
                </li>
                <li id="step-3">
                  Check the volumetric weight and number of slabs against your
                  courier quote.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A 30 × 20 × 15 cm box has a volume of 9,000 cm³. With a divisor
                of 5,000 it weighs 1.8 kg by volume. At 1 kg actual weight and
                ₹45 per 0.5 kg slab, freight is ₹180 before extras.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Should I use product or carton measurements?</summary>
                <p>
                  Measure the outside of the final carton, including any
                  additional padding that affects its dimensions.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I set a different first slab rate?</summary>
                <p>
                  This calculator uses the same charge for every slab. Use your
                  courier’s quote if the first slab is priced separately.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="volumetric-weight-shipping-cost.html">
              When a smaller box reduces your shipping bill →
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
