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
            <span>64-Byte Secret Key Generator</span>
          </div>
          <h1 className="pageTitle">64-Byte Secret Key Generator</h1>
          <p className="pageLead">
            Create 64 random bytes in hex or Base64 format.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Choose an encoding for 64 random bytes</h2>
              <p>
                The generator requests 64 bytes from the browser’s random
                source. Hex and Base64 are two representations of that amount of
                data. The output length depends on which representation you
                choose.
              </p>
              <h2 id="steps">How to use the 64-Byte Secret Key Generator</h2>
              <ol>
                <li id="step-1">
                  Check the format expected by the receiving application.
                </li>
                <li id="step-2">
                  Choose Hex or Base64 and generate one value.
                </li>
                <li id="step-3">
                  Confirm the length before copying. Keep any real secret out of
                  screenshots and shared documents.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A 64-byte value occupies 128 hexadecimal characters or 88
                standard Base64 characters with padding. A field limited to 64
                text characters cannot hold either complete string.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Does switching the format convert an existing result?
                </summary>
                <p>
                  Generating again draws fresh bytes. It does not re-encode the
                  previous output.
                </p>
              </details>
              <details id="question-2">
                <summary>Can I retrieve a lost key here?</summary>
                <p>
                  The generator keeps no recovery history. Store any required
                  value privately before leaving the page.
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
              <a
                className="tile"
                href="htpasswd-generator.html"
                data-find="Developer tools bcrypt apache"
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
                <h3>htpasswd Generator</h3>
                <p>
                  Create an Apache bcrypt entry for a username and password.
                </p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
