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
            <span>Password Generator</span>
          </div>
          <h1 className="pageTitle">Password Generator</h1>
          <p className="pageLead">
            Choose password length and the character groups to include.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Choose password length and character groups</h2>
              <p>
                The password generator selects characters from the groups you
                enable. Each result includes at least one character from every
                selected group, then shuffles the positions. Choose settings
                that match the destination’s length and symbol requirements.
              </p>
              <h2 id="steps">How to use the Password Generator</h2>
              <ol>
                <li id="step-1">
                  Set the length and select the character groups allowed by the
                  destination.
                </li>
                <li id="step-2">Choose a quantity and generate the values.</li>
                <li id="step-3">
                  Copy the chosen result directly to your password manager.
                  Avoid leaving downloads on shared devices.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For a field that accepts letters and digits only, choose length
                20, enable uppercase, lowercase and digits, then turn off
                symbols.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I require every type of character?</summary>
                <p>
                  Yes. Keep all four groups selected to include uppercase
                  letters, lowercase letters, numbers and symbols in each
                  result.
                </p>
              </details>
              <details id="question-2">
                <summary>Does this tool create an account?</summary>
                <p>
                  It generates text locally. It does not register accounts or
                  change the password of an existing service.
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
