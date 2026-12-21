export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="developers.html">Developer tools</a>
            {" / "}
            <span>Random Bytes Generator</span>
          </div>
          <h1 className="pageTitle">Random Bytes Generator</h1>
          <p className="pageLead">
            Display byte sequences in hex, decimal, octal or binary.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Compare binary, octal, decimal and hex bytes</h2>
              <p>
                Each group in a result represents one byte. The number of
                characters in that group depends on the selected base. Spacing
                keeps adjacent bytes distinct when copying sample data into a
                test or lesson.
              </p>
              <h2 id="steps">How to use the Random Bytes Generator</h2>
              <ol>
                <li id="step-1">
                  Choose how many bytes each line should contain.
                </li>
                <li id="step-2">Select a base and the number of lines.</li>
                <li id="step-3">
                  Generate values and count the space-separated groups to check
                  the length.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                One byte with decimal value 15 appears as 0f in hexadecimal, 017
                in octal and 00001111 in binary.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>What is the maximum value of a byte?</summary>
                <p>
                  An unsigned byte represents values from 0 through 255. The
                  largest value appears as ff in hexadecimal.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I change the base of an existing result?</summary>
                <p>
                  A new generation draws new bytes. The example shows equivalent
                  representations for comparison.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="hex-generator.html"
                data-find="Developer tools "
              >
                <div className="ctop">
                  <span className="badgeIcon b7">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Hex String Generator</h3>
                <p>Generate hexadecimal text in lowercase or uppercase.</p>
              </a>
              <a
                className="tile"
                href="secret-key.html"
                data-find="Developer tools "
              >
                <div className="ctop">
                  <span className="badgeIcon b7">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M20 5a6 6 0 0 0-10 6L3 18v3h4v-3h3v-2l3-2a6 6 0 0 0 7-9zM16 8h.1" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>64-Byte Secret Key Generator</h3>
                <p>Create 64 random bytes in hex or Base64 format.</p>
              </a>
              <a
                className="tile"
                href="password-generator.html"
                data-find="Developer tools "
              >
                <div className="ctop">
                  <span className="badgeIcon b7">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M20 5a6 6 0 0 0-10 6L3 18v3h4v-3h3v-2l3-2a6 6 0 0 0 7-9zM16 8h.1" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Password Generator</h3>
                <p>
                  Choose password length and the character groups to include.
                </p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
