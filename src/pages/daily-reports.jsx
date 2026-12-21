export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="store.html">Store management</a>
            {" / "}
            <span>{"Daily Sales & Profit Report"}</span>
          </div>
          <h1 className="pageTitle">{"Daily Sales & Profit Report"}</h1>
          <p className="pageLead">
            Review revenue, units sold, charges and profit by date.
          </p>
          <div className="filters">
            <a className="chip " href="inventory.html">
              Inventory Manager
            </a>
            <a className="chip " href="orders.html">
              Order Tracker
            </a>
            <a className="chip " href="low-stock.html">
              Low Stock Alerts
            </a>
            <a className="chip active" href="daily-reports.html">
              {"Daily Sales & Profit Report"}
            </a>
          </div>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Read a daily sales and profit statement</h2>
              <p>
                Delivered orders contribute sales before GST and recorded costs
                on their outcome dates. Charges reduce profit. Marking a
                delivery returned removes the original sale and recognises
                remaining charges on the return date.
              </p>
              <h2 id="steps">{"How to use the Daily Sales & Profit Report"}</h2>
              <ol>
                <li id="step-1">
                  Update order statuses and check outcome dates.
                </li>
                <li id="step-2">Select your From and Through dates.</li>
                <li id="step-3">
                  Review units, sales, goods cost and charges. Download the
                  filtered PDF or export all records to Excel.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Six units at ₹300 each generate ₹1,800 before GST. With ₹150
                cost per unit and ₹100 in line charges, profit is ₹800.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why does my order date have no revenue?</summary>
                <p>
                  Revenue appears on the delivery outcome date. Open orders
                  affect availability before they count as sales.
                </p>
              </details>
              <details id="question-2">
                <summary>Can a day show a loss with no deliveries?</summary>
                <p>
                  Yes. Unrecovered return or cancellation charges can make the
                  result negative.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="inventory.html"
                data-find="Store management stock warehouse excel inventory sku"
              >
                <div className="ctop">
                  <span className="badgeIcon b3">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Inventory Manager</h3>
                <p>
                  Track quantities, unit costs, receipts and available stock.
                </p>
              </a>
              <a
                className="tile"
                href="orders.html"
                data-find="Store management awb excel"
              >
                <div className="ctop">
                  <span className="badgeIcon b3">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Order Tracker</h3>
                <p>
                  Track order status, courier IDs, charges and delivery dates.
                </p>
              </a>
              <a
                className="tile"
                href="low-stock.html"
                data-find="Store management "
              >
                <div className="ctop">
                  <span className="badgeIcon b3">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 10a7 7 0 1 1 14 0v4l2 4H3l2-4zM10 21h4" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Low Stock Alerts</h3>
                <p>See which SKUs have reached their reorder level.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
