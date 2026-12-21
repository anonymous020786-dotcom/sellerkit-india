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
            <span>Marketplace tools</span>
          </div>
          <div className="category">
            <h1>Marketplace tools</h1>
            <p>
              Compare platform charges, plan for returns and check what you keep
              from each sale.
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
              6 tools
            </span>
          </div>
          <div className="filters">
            <a className="chip " href="index.html#everything">
              All tools
            </a>
            <a
              className="chip active"
              aria-current="page"
              href="marketplaces.html"
            >
              Marketplace tools
            </a>
            <a className="chip " href="calculators.html">
              Seller calculators
            </a>
            <a className="chip " href="documents.html">
              {"Invoices & labels"}
            </a>
            <a className="chip " href="store.html">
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
                  href="amazon-profit.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon ba">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M14 11h-4v7m0-4h3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Flipkart Profit Calculator</h3>
                  <p>
                    Compare shipping zones, collection fees and fulfilment
                    costs.
                  </p>
                </a>
                <a
                  className="tile"
                  href="meesho-profit.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon bm">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M8 18v-5q2-3 4 0v5m0-5q2-3 4 0v5" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Meesho Profit Calculator</h3>
                  <p>
                    Calculate your payout after logistics, packaging and tax.
                  </p>
                </a>
                <a
                  className="tile"
                  href="compare-marketplaces.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                <a
                  className="tile"
                  href="returns-rto.html"
                  data-find="Marketplace tools return to origin cod"
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 4 3 10l6 6M3 10h11a5 5 0 0 1 0 10h-2" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>{"Returns & RTO Calculator"}</h3>
                  <p>
                    Estimate the impact of failed deliveries and customer
                    returns.
                  </p>
                </a>
                <a
                  className="tile"
                  href="bulk-sku-profit.html"
                  data-find="Marketplace tools excel csv"
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Bulk SKU Profit Checker</h3>
                  <p>
                    Import CSV rows to find low-margin and loss-making products.
                  </p>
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
