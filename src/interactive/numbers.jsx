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
            <span>{"Numbers & identifiers"}</span>
          </div>
          <div className="category">
            <h1>{"Numbers & identifiers"}</h1>
            <p>
              Generate sample product identifiers, test numbers and random
              numeric values.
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
              10 tools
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
            <a className="chip active" aria-current="page" href="numbers.html">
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
                  href="ean-generator.html"
                  data-find="Numbers & identifiers barcode gtin ean8 ean13"
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5v14M7 5v14M10 5v14M15 5v14M17 5v14M21 5v14" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>EAN Generator</h3>
                  <p>Generate EAN-8 and EAN-13 test codes with check digits.</p>
                </a>
                <a
                  className="tile"
                  href="isbn-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 20V5q0-2 3-2h11v17H5q0-3 3-3h11M9 7h6" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>ISBN Generator</h3>
                  <p>Create ISBN-10 or ISBN-13 examples for book catalogues.</p>
                </a>
                <a
                  className="tile"
                  href="asin-generator.html"
                  data-find="Numbers & identifiers "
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
                  <h3>ASIN Generator</h3>
                  <p>Create ten-character mock Amazon identifiers.</p>
                </a>
                <a
                  className="tile"
                  href="imei-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M6 2h12v20H6zM11 19h2" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>IMEI Generator</h3>
                  <p>Make synthetic 15-digit device identifiers for testing.</p>
                </a>
                <a
                  className="tile"
                  href="random-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 3 6 21M18 3l-4 18M3 9h18M3 15h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Number Generator</h3>
                  <p>Pick integers within an inclusive range.</p>
                </a>
                <a
                  className="tile"
                  href="fixed-length-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 3 6 21M18 3l-4 18M3 9h18M3 15h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Fixed-Length Number Generator</h3>
                  <p>Create numeric strings with an exact digit count.</p>
                </a>
                <a
                  className="tile"
                  href="decimal-number.html"
                  data-find="Numbers & identifiers floating point"
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 3 6 21M18 3l-4 18M3 9h18M3 15h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Decimal Number Generator</h3>
                  <p>Generate random floats with up to six decimal places.</p>
                </a>
                <a
                  className="tile"
                  href="prime-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 3 6 21M18 3l-4 18M3 9h18M3 15h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Prime Number Generator</h3>
                  <p>Sample prime numbers within a chosen interval.</p>
                </a>
                <a
                  className="tile"
                  href="pin-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 5a6 6 0 0 0-10 6L3 18v3h4v-3h3v-2l3-2a6 6 0 0 0 7-9zM16 8h.1" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>PIN Generator</h3>
                  <p>Generate numeric samples with four to twelve digits.</p>
                </a>
                <a
                  className="tile"
                  href="wps-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 5a6 6 0 0 0-10 6L3 18v3h4v-3h3v-2l3-2a6 6 0 0 0 7-9zM16 8h.1" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>WPS Number Generator</h3>
                  <p>
                    Create eight-digit WPS samples or ten-digit test numbers.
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
