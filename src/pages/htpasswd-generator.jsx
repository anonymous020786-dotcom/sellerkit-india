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
            <span>htpasswd Generator</span>
          </div>
          <h1 className="pageTitle">htpasswd Generator</h1>
          <p className="pageLead">
            Create an Apache bcrypt entry for a username and password.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Create an Apache password-file entry</h2>
              <p>
                The tool combines a username with a bcrypt password hash in the
                format used by an Apache password file. It processes one entry
                at a time with cost 12. The output is intended for a server
                configured to accept bcrypt.
              </p>
              <h2 id="steps">How to use the htpasswd Generator</h2>
              <ol>
                <li id="step-1">
                  Enter a username using letters, digits, periods, underscores
                  or hyphens.
                </li>
                <li id="step-2">
                  Enter the password and generate the entry locally.
                </li>
                <li id="step-3">
                  Copy the complete line including the username, colon and
                  bcrypt field. Treat the file as sensitive.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                For username seller, the output starts with seller:$2y$12$ and
                continues with the generated salt and hash. That prefix by
                itself is not a usable entry.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>
                  Why does repeating the same input give a different line?
                </summary>
                <p>
                  Bcrypt uses a fresh random salt for each generation. Different
                  stored strings can represent the same password.
                </p>
              </details>
              <details id="question-2">
                <summary>
                  Why is a password rejected even with fewer than 72 characters?
                </summary>
                <p>
                  The input limit is 72 UTF-8 bytes. Some characters use several
                  bytes each.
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
