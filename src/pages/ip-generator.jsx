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
            <span>IP Address Generator</span>
          </div>
          <h1 className="pageTitle">IP Address Generator</h1>
          <p className="pageLead">
            Generate IPv4, IPv6, private or documentation addresses.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Choose a suitable sample IP address</h2>
              <p>
                IP address fields may need to accept dotted IPv4 and
                colon-separated IPv6 formats. Documentation modes draw from
                example ranges, while private mode produces addresses suitable
                for mock internal network records.
              </p>
              <h2 id="steps">How to use the IP Address Generator</h2>
              <ol>
                <li id="step-1">Choose an address family and scope.</li>
                <li id="step-2">
                  Set the number of rows and generate the list.
                </li>
                <li id="step-3">
                  Use documentation ranges in examples that other people will
                  read.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                An IPv4 example is 192.0.2.25. The IPv6 documentation option can
                produce a value such as 2001:db8::a1b2. Compare how both fit in
                a narrow column.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does public format mean an address is reachable?
                </summary>
                <p>
                  No. The generator does not check routing, ownership or
                  reachability.
                </p>
              </details>
              <details id="question-2">
                <summary>Can this show my own public address?</summary>
                <p>
                  Use My Public IP for that. This tool produces sample addresses
                  without examining your connection.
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
