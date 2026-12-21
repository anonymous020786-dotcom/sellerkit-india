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
            <span>Hex String Generator</span>
          </div>
          <h1 className="pageTitle">Hex String Generator</h1>
          <p className="pageLead">
            Generate hexadecimal text in lowercase or uppercase.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Generate hexadecimal strings of a chosen length</h2>
              <p>
                Hexadecimal represents values with digits 0 to 9 and letters A
                to F. This generator lets you control the exact number of
                characters, including odd lengths, for testing colour fields,
                sample references or fixed-width data.
              </p>
              <h2 id="steps">How to use the Hex String Generator</h2>
              <ol>
                <li id="step-1">Choose a character count from 1 to 256.</li>
                <li id="step-2">Select the letter case and quantity.</li>
                <li id="step-3">
                  Generate the values and add any prefix your destination
                  expects.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A six-character result such as 2468AC can become the CSS colour
                #2468AC after adding the hash symbol.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>How many bytes are in 32 hex characters?</summary>
                <p>
                  Two hex digits represent one byte, so 32 characters can encode
                  16 whole bytes.
                </p>
              </details>
              <details id="question-2">
                <summary>Does uppercase change the value?</summary>
                <p>
                  Uppercase and lowercase letters represent the same hex digits,
                  although a text field may compare their spelling differently.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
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
