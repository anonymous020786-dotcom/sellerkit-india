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
            <span>My Public IP</span>
          </div>
          <h1 className="pageTitle">My Public IP</h1>
          <p className="pageLead">
            Check your visible internet address using ipify.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Understand the address a website sees</h2>
              <p>
                A public IP lookup displays the address visible to an external
                service for your current connection. A router, office network,
                VPN or mobile provider may share one public address across many
                devices.
              </p>
              <h2 id="steps">How to use the My Public IP</h2>
              <ol>
                <li id="step-1">
                  Read the notice about sending a request to ipify.
                </li>
                <li id="step-2">
                  Choose Get my IP when you want to make the request.
                </li>
                <li id="step-3">
                  Copy the result only if needed. Use the direct link if the
                  browser blocks the request.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                If you switch from home Wi-Fi to mobile data, a second lookup
                may show a different address. The result describes the
                connection used at the moment of each request.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I use this tool offline?</summary>
                <p>
                  No. An external service must observe the request to report its
                  public address.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Does this show the device address on my local network?
                </summary>
                <p>
                  It shows the address seen by ipify. The private address
                  assigned by your router can be different.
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
