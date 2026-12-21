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
            <span>Order Tracker</span>
          </div>
          <h1 className="pageTitle">Order Tracker</h1>
          <p className="pageLead">
            Track order status, courier IDs, charges and delivery dates.
          </p>
          <div className="filters">
            <a className="chip " href="inventory.html">
              Inventory Manager
            </a>
            <a className="chip active" href="orders.html">
              Order Tracker
            </a>
            <a className="chip " href="low-stock.html">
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
              <h2>Follow orders from packing to delivery</h2>
              <p>
                The tracker connects each order line to an inventory SKU. Status
                determines whether units remain committed and whether the line
                appears in a daily report. Tracking IDs help you match a parcel
                to a courier record.
              </p>
              <h2 id="steps">How to use the Order Tracker</h2>
              <ol>
                <li id="step-1">
                  Create the inventory SKU and add a unique order ID and
                  channel.
                </li>
                <li id="step-2">
                  Enter quantity, sale price before GST, unit cost and total
                  line charges.
                </li>
                <li id="step-3">
                  Update status and tracking ID. Enter the outcome date on
                  delivery, return or cancellation.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For order A101 with two SKUs, use A101-1 and A101-2. Split a
                shared ₹80 charge across the lines so the total remains ₹80.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does the courier update tracking automatically?
                </summary>
                <p>
                  Update statuses manually or import a revised workbook. The
                  tracker does not poll courier systems.
                </p>
              </details>
              <details id="question-2">
                <summary>What happens when an order is returned?</summary>
                <p>
                  Units go back into available stock and the original sale
                  leaves the report. Enter only unrecovered charges.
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
