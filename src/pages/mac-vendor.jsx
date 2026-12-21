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
            <span>MAC Vendor Lookup</span>
          </div>
          <h1 className="pageTitle">MAC Vendor Lookup</h1>
          <p className="pageLead">
            Look up an organisation using its IEEE MA-L prefix.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Read a MAC vendor prefix</h2>
              <p>
                The lookup uses the first six hexadecimal digits to search a
                bundled IEEE MA-L registry snapshot. It returns the registered
                organisation where a matching assignment exists. It does not
                identify a particular person or device model.
              </p>
              <h2 id="steps">How to use the MAC Vendor Lookup</h2>
              <ol>
                <li id="step-1">
                  Paste a complete MAC address or the first six hex digits.
                </li>
                <li id="step-2">
                  Choose Find vendor to search the local registry.
                </li>
                <li id="step-3">
                  Check the organisation name and confirm that the prefix was
                  entered correctly.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                The prefix 00:50:56 and the full sample 00:50:56:12:34:56 return
                the same VMware assignment. The final three bytes do not affect
                this lookup.
              </p>
              <a
                href="https://standards-oui.ieee.org/oui/oui.csv"
                rel="noreferrer"
                target="_blank"
              >
                IEEE MA-L assignments ↗
              </a>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why is there no matching vendor?</summary>
                <p>
                  Locally administered addresses, smaller allocations and
                  assignments newer than the snapshot may be absent.
                </p>
              </details>
              <details id="question-2">
                <summary>Does the search send my address to a server?</summary>
                <p>
                  The registry file is searched locally. The entered value is
                  not submitted to a remote lookup service.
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
