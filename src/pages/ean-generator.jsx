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
            <span>EAN Generator</span>
          </div>
          <h1 className="pageTitle">EAN Generator</h1>
          <p className="pageLead">
            Generate EAN-8 and EAN-13 test codes with check digits.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Test EAN fields and barcode layouts</h2>
              <p>
                EAN-8 and EAN-13 contain a calculated final digit. Synthetic
                examples help test length checks, leading zeros and printed
                labels. A correct check digit alone cannot establish ownership
                of a product identifier.
              </p>
              <h2 id="steps">How to use the EAN Generator</h2>
              <ol>
                <li id="step-1">
                  Select EAN-8 or EAN-13 and choose a quantity.
                </li>
                <li id="step-2">
                  Generate the codes and copy them as text to preserve leading
                  zeros.
                </li>
                <li id="step-3">
                  For a print test, send up to 200 results to the barcode maker.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                The 12-digit body 400638133393 has check digit 1, giving
                4006381333931. Your generated values will differ.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I list a product with a generated EAN?</summary>
                <p>
                  Use the identifier assigned to your real product. A random
                  sample may already belong to another item.
                </p>
              </details>
              <details id="question-2">
                <summary>Why did a code become shorter in Excel?</summary>
                <p>
                  Excel may interpret a digit string as a number. Import the
                  column as text to preserve its full length.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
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
                href="asin-generator.html"
                data-find="Numbers & identifiers "
              >
                <div className="ctop">
                  <span className="badgeIcon ba">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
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
