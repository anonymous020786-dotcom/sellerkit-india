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
            <span>Base64 Generator</span>
          </div>
          <h1 className="pageTitle">Base64 Generator</h1>
          <p className="pageLead">
            Encode UTF-8 text or random bytes with URL-safe output.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Encode text or random bytes as Base64</h2>
              <p>
                Base64 represents bytes using a printable alphabet. You can
                encode a specific UTF-8 string or generate a fresh sequence of
                bytes. The URL-safe option substitutes characters that are
                easier to use in paths and removes trailing padding.
              </p>
              <h2 id="steps">How to use the Base64 Generator</h2>
              <ol>
                <li id="step-1">Choose Standard or URL safe.</li>
                <li id="step-2">
                  Enter text for a single conversion or leave it empty and
                  select a byte count.
                </li>
                <li id="step-3">
                  Generate the output and check whether the receiving field
                  expects padding.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                The text SKU becomes U0tV. A single A becomes QQ== in standard
                mode and QQ in this tool’s URL-safe mode.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does Base64 keep the input secret?</summary>
                <p>
                  No. Anyone with the output can decode it. Avoid sharing
                  encoded private information.
                </p>
              </details>
              <details id="question-2">
                <summary>Why is quantity disabled when I enter text?</summary>
                <p>
                  A fixed string has one representation for the selected
                  encoding. Bulk mode is for generating different random inputs.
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
