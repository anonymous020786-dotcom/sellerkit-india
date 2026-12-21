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
            <span>Coin Address Generator</span>
          </div>
          <h1 className="pageTitle">Coin Address Generator</h1>
          <p className="pageLead">
            Create Bitcoin or Litecoin testnet address samples.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Test coin address fields without a wallet</h2>
              <p>
                The generator produces synthetic address strings for
                test-network interfaces. It adds the network prefix and checksum
                before encoding the output. No balance, account or spendable key
                is associated with the generated data.
              </p>
              <h2 id="steps">How to use the Coin Address Generator</h2>
              <ol>
                <li id="step-1">
                  Select Bitcoin testnet or Litecoin testnet P2SH.
                </li>
                <li id="step-2">
                  Choose a quantity and generate the sample strings.
                </li>
                <li id="step-3">
                  Copy them into an isolated mock form to check field length and
                  wrapping.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Generate three Bitcoin testnet examples and three Litecoin
                testnet examples in separate batches. Label each batch so that
                the network is clear in your test records.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I receive funds at these addresses?</summary>
                <p>
                  Never send funds to these samples. There is no private key to
                  recover them.
                </p>
              </details>
              <details id="question-2">
                <summary>Will the tool contact a blockchain service?</summary>
                <p>
                  Generation takes place in the browser. It does not query
                  balances or broadcast transactions.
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
