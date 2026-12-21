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
            <span>Address Generator</span>
          </div>
          <h1 className="pageTitle">Address Generator</h1>
          <p className="pageLead">
            Make fictional street addresses with sample postal details.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Create fictional delivery records</h2>
              <p>
                The generator combines a sample street and building number with
                a city, region and postal code. Use these records to test
                address layouts without sharing customer information. The list
                covers selected cities rather than every postal district.
              </p>
              <h2 id="steps">How to use the Address Generator</h2>
              <ol>
                <li id="step-1">
                  Choose India, another listed country or Worldwide.
                </li>
                <li id="step-2">
                  Decide whether to include city coordinates and set the
                  quantity.
                </li>
                <li id="step-3">
                  Generate the records and check how long lines fit in your
                  form.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A sample such as 27 Sample Lane, Pune, Maharashtra, 411001,
                India lets you check the order of address fields on a label.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I ship to a generated address?</summary>
                <p>
                  No. The street and house number are invented and have not been
                  validated for delivery.
                </p>
              </details>
              <details id="question-2">
                <summary>Do the coordinates identify the street?</summary>
                <p>
                  They represent the selected city. Use them for a general map
                  preview only.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="city-address.html"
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
                <h3>City Address Generator</h3>
                <p>
                  Sample cities, regions and postal codes with optional
                  coordinates.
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
