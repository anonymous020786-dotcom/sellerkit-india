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
            <span>{"Date & time"}</span>
          </div>
          <div className="category">
            <h1>{"Date & time"}</h1>
            <p>
              Generate date and time examples for orders, delivery windows and
              test datasets.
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
              3 tools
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
            <a className="chip " href="store.html">
              Store management
            </a>
            <a className="chip " href="numbers.html">
              {"Numbers & identifiers"}
            </a>
            <a className="chip " href="addresses.html">
              {"Addresses & networks"}
            </a>
            <a className="chip active" aria-current="page" href="dates.html">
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
                  href="date-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5h18v16H3zM7 3v4M17 3v4M3 11h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Date Generator</h3>
                  <p>Sample past or future dates in eleven formats.</p>
                </a>
                <a
                  className="tile"
                  href="date-time-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5h18v16H3zM7 3v4M17 3v4M3 11h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Date and Time Generator</h3>
                  <p>Generate timestamps with 12-hour or 24-hour time.</p>
                </a>
                <a
                  className="tile"
                  href="time-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Time Generator</h3>
                  <p>Sample clock times within a daily window.</p>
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
