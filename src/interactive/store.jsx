import { useSearch } from "../useSearch.js";
export default function Page() {
  const search = useSearch(false);
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <span>Store management</span>
          </div>
          <div className="category">
            <h1>Store management</h1>
            <p>
              Manage stock, track orders and review sales using local records
              and Excel backups.
            </p>
            <form className="searchbox" role="search" onSubmit={search.submit}>
              <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6" />
              </svg>
              <input
                id="search"
                onChange={search.change}
                type="search"
                placeholder="Search tools, e.g. GST invoice"
                autoComplete="off"
                aria-label="Search tools"
              />
              <button aria-label="Show results">
                <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="directory wrap" id="everything">
          <div className="dirHead">
            <h2>Browse tools</h2>
            <span id="count" aria-live="polite">
              4 tools
            </span>
          </div>
          <div className="filters">
            <a className="chip " href="index.html#everything">
              All tools
            </a>
            <a className="chip " href="marketplaces.html">
              Marketplace tools
            </a>
            <a className="chip " href="calculators.html">
              Seller calculators
            </a>
            <a className="chip " href="documents.html">
              {"Invoices & labels"}
            </a>
            <a className="chip active" aria-current="page" href="store.html">
              Store management
            </a>
            <a className="chip " href="numbers.html">
              {"Numbers & identifiers"}
            </a>
            <a className="chip " href="addresses.html">
              {"Addresses & networks"}
            </a>
            <a className="chip " href="dates.html">
              {"Date & time"}
            </a>
            <a className="chip " href="developers.html">
              Developer tools
            </a>
            <a className="chip " href="generators.html">
              All generators
            </a>
          </div>
          <div>
            <section className="group">
              <div className="toolGrid">
                <a
                  className="tile"
                  href="inventory.html"
                  data-find="Store management stock warehouse excel inventory sku"
                >
                  <div className="ctop">
                    <span className="badgeIcon b3">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
          <p className="empty" hidden>
            {"No matching tools. "}
            <a href="index.html#search">Search all 47 tools →</a>
          </p>
        </div>
      </main>
    </>
  );
}
