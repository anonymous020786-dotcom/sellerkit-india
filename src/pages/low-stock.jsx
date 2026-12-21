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
            <span>Low Stock Alerts</span>
          </div>
          <h1 className="pageTitle">Low Stock Alerts</h1>
          <p className="pageLead">
            See which SKUs have reached their reorder level.
          </p>
          <div className="filters">
            <a className="chip " href="inventory.html">
              Inventory Manager
            </a>
            <a className="chip " href="orders.html">
              Order Tracker
            </a>
            <a className="chip active" href="low-stock.html">
              Low Stock Alerts
            </a>
            <a className="chip " href="daily-reports.html">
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
              <h2>Decide which products need restocking</h2>
              <p>
                An alert compares available units with the threshold for each
                SKU. This catches stock tied up in open orders as well as
                products that have sold out. Changes to orders and receipts
                update the list.
              </p>
              <h2 id="steps">How to use the Low Stock Alerts</h2>
              <ol>
                <li id="step-1">Set the alert quantity in Inventory.</li>
                <li id="step-2">
                  Search the low-stock list by SKU or product name.
                </li>
                <li id="step-3">
                  Record deliveries with Edit and check that the new count
                  clears the threshold.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                At three sales per day with a four-day replenishment time, 12
                units cover the expected wait. An alert at 15 adds three units
                of buffer.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does the alert trigger at exactly the threshold?
                </summary>
                <p>
                  Yes. An item with five available units and an alert level of
                  five appears in the list.
                </p>
              </details>
              <details id="question-2">
                <summary>Will I receive an email?</summary>
                <p>
                  Alerts appear inside SellerKit. Check the list in the browser
                  where you keep your records.
                </p>
              </details>
            </section>
          </article>
          <div className="readAlso">
            {"From the seller blog "}
            <a href="inventory-reorder-level.html">
              How to set a reorder level for each SKU →
            </a>
          </div>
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
                href="daily-reports.html"
                data-find="Store management profit loss excel"
              >
                <div className="ctop">
                  <span className="badgeIcon b3">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3v18h18M7 15l5-6 4 3 5-7" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>{"Daily Sales & Profit Report"}</h3>
                <p>Review revenue, units sold, charges and profit by date.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
