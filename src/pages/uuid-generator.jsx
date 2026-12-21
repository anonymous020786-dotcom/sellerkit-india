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
            <span>UUID Generator</span>
          </div>
          <h1 className="pageTitle">UUID Generator</h1>
          <p className="pageLead">
            Create random UUID v4 values or named v3 and v5 identifiers.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Choose between random and repeatable UUIDs</h2>
              <p>
                Version 4 creates random identifiers. Versions 3 and 5 derive a
                repeatable identifier from a namespace and a name. This lets you
                use a stable reference for repeated imports or a fresh
                identifier for every new event.
              </p>
              <h2 id="steps">How to use the UUID Generator</h2>
              <ol>
                <li id="step-1">
                  Choose version 4 for a random value or version 3 or 5 for a
                  named one.
                </li>
                <li id="step-2">
                  For a named identifier, choose the namespace and enter the
                  exact name.
                </li>
                <li id="step-3">
                  Generate the UUID and preserve its hyphens when required by
                  the destination.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                Version 5 with the DNS namespace and www.widgets.com produces
                21f7f8de-8051-5b89-8680-0195ef798b6a. Reusing both inputs
                produces the same result.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Why does a named version sometimes change?</summary>
                <p>
                  If you leave the name blank, this page generates a random
                  input. Enter the same name and namespace to make the output
                  repeatable.
                </p>
              </details>
              <details id="question-2">
                <summary>Does the namespace matter?</summary>
                <p>
                  Yes. The same name in the DNS and URL namespaces represents
                  two different inputs.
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
