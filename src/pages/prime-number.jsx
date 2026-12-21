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
            <span>Prime Number Generator</span>
          </div>
          <h1 className="pageTitle">Prime Number Generator</h1>
          <p className="pageLead">
            Sample prime numbers within a chosen interval.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Sample primes in an interval</h2>
              <p>
                A prime is a whole number greater than one divisible only by one
                and itself. The generator finds the primes within your bounds
                and samples from that list for classroom exercises and numerical
                tests.
              </p>
              <h2 id="steps">How to use the Prime Number Generator</h2>
              <ol>
                <li id="step-1">
                  Set the lower bound to at least 2 and the upper bound to at
                  most 1,000,000.
                </li>
                <li id="step-2">Choose a quantity.</li>
                <li id="step-3">
                  Generate the results and compare with a small known range.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                From 10 to 20 the only possible results are 11, 13, 17 and 19.
                Ten results will therefore contain repeats.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why does 24 to 28 give no results?</summary>
                <p>
                  Every integer there has another factor. Extend the upper bound
                  to 29 to include a prime.
                </p>
              </details>
              <details id="question-2">
                <summary>Does this list all primes in order?</summary>
                <p>
                  It samples with replacement. Results are unsorted and may omit
                  some candidates.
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
