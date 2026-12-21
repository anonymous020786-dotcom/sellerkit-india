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
            <span>ISBN Generator</span>
          </div>
          <h1 className="pageTitle">ISBN Generator</h1>
          <p className="pageLead">
            Create ISBN-10 or ISBN-13 examples for book catalogues.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Check book catalogue imports</h2>
              <p>
                A catalogue may need to accept ten-character and thirteen-digit
                ISBNs. The generator creates samples with calculated check
                characters so you can test both lengths before importing real
                titles.
              </p>
              <h2 id="steps">How to use the ISBN Generator</h2>
              <ol>
                <li id="step-1">Choose ISBN-10 or ISBN-13.</li>
                <li id="step-2">Generate a batch to test the import layout.</li>
                <li id="step-3">
                  Copy the results into a text column and check that the final
                  character survives export.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                An ISBN-10 such as 080442957X tests two issues at once, a
                leading zero and an X check character.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why does a book identifier end in X?</summary>
                <p>
                  An ISBN-10 check character can use X for the value ten.
                  ISBN-13 uses digits only.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I assign a result to a new book?</summary>
                <p>
                  These are test strings. Obtain an assigned ISBN for the
                  publication and edition you intend to distribute.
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
