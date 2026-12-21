export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="addresses.html">{"Addresses & networks"}</a>
            {" / "}
            <span>City Address Generator</span>
          </div>
          <h1 className="pageTitle">City Address Generator</h1>
          <p className="pageLead">
            Sample cities, regions and postal codes with optional coordinates.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Test city, state and postal fields</h2>
              <p>
                A city-level record omits the house number and street. This
                makes it useful for testing location selectors or checking how a
                table handles postal codes with letters, spaces or leading
                zeros.
              </p>
              <h2 id="steps">How to use the City Address Generator</h2>
              <ol>
                <li id="step-1">Choose a country or use the worldwide list.</li>
                <li id="step-2">
                  Enable coordinates for a map test, then choose a batch size.
                </li>
                <li id="step-3">
                  Copy the results into a test form or download them as text.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A sample city record for Bengaluru includes Karnataka, 560001
                and India. A Toronto record illustrates how an alphanumeric
                postal code appears in the same column.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Will every result be a different city?</summary>
                <p>
                  The tool samples from a limited list. Repeats are expected,
                  especially when one country has just a few entries.
                </p>
              </details>
              <details id="question-2">
                <summary>Is this a complete postal directory?</summary>
                <p>
                  No. The records are selected examples for layout and
                  data-entry testing.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="address-generator.html"
                data-find="Addresses & networks "
              >
                <div className="ctop">
                  <span className="badgeIcon b5">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Address Generator</h3>
                <p>
                  Make fictional street addresses with sample postal details.
                </p>
              </a>
              <a
                className="tile"
                href="coin-address.html"
                data-find="Addresses & networks "
              >
                <div className="ctop">
                  <span className="badgeIcon b5">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M9 7h7M9 10h7m-6-3q8 3 0 6l5 5" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Coin Address Generator</h3>
                <p>Create Bitcoin or Litecoin testnet address samples.</p>
              </a>
              <a
                className="tile"
                href="ip-generator.html"
                data-find="Addresses & networks "
              >
                <div className="ctop">
                  <span className="badgeIcon b5">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>IP Address Generator</h3>
                <p>Generate IPv4, IPv6, private or documentation addresses.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
