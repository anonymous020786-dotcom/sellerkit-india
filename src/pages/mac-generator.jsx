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
            <span>MAC Address Generator</span>
          </div>
          <h1 className="pageTitle">MAC Address Generator</h1>
          <p className="pageLead">
            Create sample MAC addresses with a chosen separator or vendor.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Create MAC values for sample device lists</h2>
              <p>
                A MAC address is displayed here as six hexadecimal byte pairs.
                Local mode creates a locally administered example. Vendor mode
                combines an IEEE MA-L prefix from the bundled list with three
                random bytes.
              </p>
              <h2 id="steps">How to use the MAC Address Generator</h2>
              <ol>
                <li id="step-1">
                  Choose local mode, a random vendor or a vendor search.
                </li>
                <li id="step-2">
                  Select a divider and enter a vendor name or prefix if needed.
                </li>
                <li id="step-3">
                  Generate the batch and check the format expected by your test
                  system.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                The sample 02:11:22:33:44:55 contains the same bytes as
                02-11-22-33-44-55. Changing the divider lets you test different
                notation rules.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does a vendor prefix prove the hardware exists?
                </summary>
                <p>
                  No. The remaining bytes are random and the generator does not
                  inspect hardware.
                </p>
              </details>
              <details id="question-2">
                <summary>Can a generated value be repeated?</summary>
                <p>
                  Yes. Check for duplicate values before importing a sample
                  dataset that requires unique keys.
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
