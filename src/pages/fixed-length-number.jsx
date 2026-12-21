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
            <span>Fixed-Length Number Generator</span>
          </div>
          <h1 className="pageTitle">Fixed-Length Number Generator</h1>
          <p className="pageLead">
            Create numeric strings with an exact digit count.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Create numeric references of a fixed width</h2>
              <p>
                These samples help test order fields that accept exactly the
                same digit count. The first digit is always nonzero so that
                short references retain their width even when interpreted as
                whole numbers.
              </p>
              <h2 id="steps">How to use the Fixed-Length Number Generator</h2>
              <ol>
                <li id="step-1">Choose a length between 1 and 128 digits.</li>
                <li id="step-2">Set a quantity and generate references.</li>
                <li id="step-3">
                  Import long values as text to preserve all digits.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                With a length of eight, 48310572 is a possible result. A
                seven-digit value would fail the same width check.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can the first digit be zero?</summary>
                <p>
                  The first digit runs from 1 to 9. Use the PIN generator for
                  shorter strings that may begin with zero.
                </p>
              </details>
              <details id="question-2">
                <summary>Why does my sheet show scientific notation?</summary>
                <p>
                  Numeric columns can reformat or round long identifiers. Set
                  the destination column to text before importing.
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
