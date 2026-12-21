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
            <span>Inventory Manager</span>
          </div>
          <h1 className="pageTitle">Inventory Manager</h1>
          <p className="pageLead">
            Track quantities, unit costs, receipts and available stock.
          </p>
          <div className="filters">
            <a className="chip active" href="inventory.html">
              Inventory Manager
            </a>
            <a className="chip " href="orders.html">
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
              <h2>Track available inventory by SKU</h2>
              <p>
                Total received records cumulative supply, including opening
                stock. The manager subtracts units committed to pending, packed,
                shipped and delivered orders. Cancelled and returned units
                become available again.
              </p>
              <h2 id="steps">How to use the Inventory Manager</h2>
              <ol>
                <li id="step-1">
                  Add a product with a unique SKU, starting quantity, unit cost
                  and alert level.
                </li>
                <li id="step-2">
                  Record sales in Order Tracker and use Restock units when a new
                  batch arrives.
                </li>
                <li id="step-3">
                  Review availability and export a workbook before changing
                  browser or device.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Start with 30 units, reserve eight for orders and receive ten
                more. Total received becomes 40 and available stock becomes 32.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I import a count from Excel?</summary>
                <p>
                  Enter cumulative receipts. If historical orders are included,
                  entering the remaining shelf count would deduct those sales
                  again.
                </p>
              </details>
              <details id="question-2">
                <summary>Will a cost change alter old profits?</summary>
                <p>
                  Existing orders retain their recorded unit cost. The new cost
                  applies to later orders.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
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
