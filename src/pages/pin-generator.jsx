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
            <span>PIN Generator</span>
          </div>
          <h1 className="pageTitle">PIN Generator</h1>
          <p className="pageLead">
            Generate numeric samples with four to twelve digits.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Check forms that accept short PINs</h2>
              <p>
                A PIN is a string of digits that can begin with zero. Use these
                samples to test numeric keypads, masked fields and exports that
                need to preserve the original character count.
              </p>
              <h2 id="steps">How to use the PIN Generator</h2>
              <ol>
                <li id="step-1">Choose four to twelve digits.</li>
                <li id="step-2">
                  Select the number of records and generate them.
                </li>
                <li id="step-3">
                  Paste results as text and check the leading zeros.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A four-digit field should keep 0042 as four characters. If it
                displays 42, the field is converting the entry to a number.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does the tool send an OTP?</summary>
                <p>
                  There is no delivery or verification service. These values are
                  generated locally for testing.
                </p>
              </details>
              <details id="question-2">
                <summary>Is this an Indian postal code lookup?</summary>
                <p>
                  No. It creates digit strings without matching six-digit values
                  to postal locations.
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
