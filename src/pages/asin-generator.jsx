export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="numbers.html">{"Numbers & identifiers"}</a>
            {" / "}
            <span>ASIN Generator</span>
          </div>
          <h1 className="pageTitle">ASIN Generator</h1>
          <p className="pageLead">
            Create ten-character mock Amazon identifiers.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Populate a mock Amazon catalogue</h2>
              <p>
                Use these ASIN samples to test product matching, search and
                catalogue exports without relying on a live listing. Each
                generated string begins with B0 followed by eight uppercase
                letters or digits.
              </p>
              <h2 id="steps">How to use the ASIN Generator</h2>
              <ol>
                <li id="step-1">Choose the number of mock entries.</li>
                <li id="step-2">
                  Generate values and paste them into the ASIN column.
                </li>
                <li id="step-3">
                  Keep the samples in a test dataset and replace them before
                  publication.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                B0TEST1234 is a ten-character example. Pairing it with SKU
                TEE-BLU-M lets you check that the fields stay distinct.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does this find an existing product?</summary>
                <p>
                  The generator creates random text without querying Amazon. A
                  coincidental match does not verify a listing.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I use this as a stock code?</summary>
                <p>
                  Keep your own stock identifier in a separate SKU field so it
                  can stay consistent across marketplaces.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="ean-generator.html"
                data-find="Numbers & identifiers barcode gtin ean8 ean13"
              >
                <div className="ctop">
                  <span className="badgeIcon b4">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
                href="imei-generator.html"
                data-find="Numbers & identifiers "
              >
                <div className="ctop">
                  <span className="badgeIcon b4">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
