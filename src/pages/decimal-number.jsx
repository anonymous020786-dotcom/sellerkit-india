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
            <span>Decimal Number Generator</span>
          </div>
          <h1 className="pageTitle">Decimal Number Generator</h1>
          <p className="pageLead">
            Generate random floats with up to six decimal places.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Generate prices and measurements</h2>
              <p>
                Random decimal values can fill sample price lists or product
                weights. The decimal setting controls displayed precision,
                including trailing zeros, so you can test currency and
                fractional quantities.
              </p>
              <h2 id="steps">How to use the Decimal Number Generator</h2>
              <ol>
                <li id="step-1">Choose lower and upper bounds.</li>
                <li id="step-2">
                  Set zero to six decimal places and a quantity.
                </li>
                <li id="step-3">
                  Generate values and check precision in the destination field.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For parcel weights from 0.250 to 1.500 kg, request three decimal
                places. A value such as 0.800 should retain both zeros in a text
                field.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why is there no result in a narrow interval?</summary>
                <p>
                  The range may contain no value at the selected precision.
                  Increase the decimal places or widen the bounds.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I create prices ending only in .99?</summary>
                <p>
                  The generator samples all allowed endings. Generate whole
                  rupee amounts and append the fixed fraction separately.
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
