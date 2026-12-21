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
            <span>Hash Generator</span>
          </div>
          <h1 className="pageTitle">Hash Generator</h1>
          <p className="pageLead">
            Calculate SHA-256, SHA-512 and other text digests or checksums.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Calculate a digest from exact text</h2>
              <p>
                A text digest helps compare two copies of the same string. The
                generator uses the UTF-8 bytes of the input. Letters, spaces and
                punctuation all contribute to the result, so a trailing space
                can explain an unexpected mismatch.
              </p>
              <h2 id="steps">How to use the Hash Generator</h2>
              <ol>
                <li id="step-1">
                  Select the algorithm expected by your comparison system.
                </li>
                <li id="step-2">
                  Enter the exact string and choose Calculate hash.
                </li>
                <li id="step-3">
                  Compare the entire output with the expected value using the
                  same algorithm on both sides.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                With SHA-256 selected, the text abc produces a 64-character
                hexadecimal digest beginning ba7816bf. Adding a space changes
                the digest.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I upload a file to verify it?</summary>
                <p>
                  This field processes text. Entering a file name gives the
                  digest of its name rather than the contents of the file.
                </p>
              </details>
              <details id="question-2">
                <summary>Why are there several types of checksum?</summary>
                <p>
                  Different formats use different algorithms. Choose the one
                  specified by the receiving system when reproducing an existing
                  checksum.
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
