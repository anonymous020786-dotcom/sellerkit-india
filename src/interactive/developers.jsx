import { useSearch } from "../useSearch.js";
export default function Page() {
  const search = useSearch(false);
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <span>Developer tools</span>
          </div>
          <div className="category">
            <h1>Developer tools</h1>
            <p>
              Generate passwords, byte strings and UUIDs or encode and hash text
              in your browser.
            </p>
            <form className="searchbox" role="search" onSubmit={search.submit}>
              <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6" />
              </svg>
              <input
                id="search"
                onChange={search.change}
                type="search"
                placeholder="Search tools, e.g. GST invoice"
                autoComplete="off"
                aria-label="Search tools"
              />
              <button aria-label="Show results">
                <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                  <path d="M5 12h14m-6-6 6 6-6 6" />
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="directory wrap" id="everything">
          <div className="dirHead">
            <h2>Browse tools</h2>
            <span id="count" aria-live="polite">
              8 tools
            </span>
          </div>
          <div className="filters">
            <a className="chip " href="index.html#everything">
              All tools
            </a>
            <a className="chip " href="marketplaces.html">
              Marketplace tools
            </a>
            <a className="chip " href="calculators.html">
              Seller calculators
            </a>
            <a className="chip " href="documents.html">
              {"Invoices & labels"}
            </a>
            <a className="chip " href="store.html">
              Store management
            </a>
            <a className="chip " href="numbers.html">
              {"Numbers & identifiers"}
            </a>
            <a className="chip " href="addresses.html">
              {"Addresses & networks"}
            </a>
            <a className="chip " href="dates.html">
              {"Date & time"}
            </a>
            <a
              className="chip active"
              aria-current="page"
              href="developers.html"
            >
              Developer tools
            </a>
            <a className="chip " href="generators.html">
              All generators
            </a>
          </div>
          <div>
            <section className="group">
              <div className="toolGrid">
                <a
                  className="tile"
                  href="hex-generator.html"
                  data-find="Developer tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon b7">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                <a
                  className="tile"
                  href="base64-generator.html"
                  data-find="Developer tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon b7">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Base64 Generator</h3>
                  <p>Encode UTF-8 text or random bytes with URL-safe output.</p>
                </a>
                <a
                  className="tile"
                  href="bytes-generator.html"
                  data-find="Developer tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon b7">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Bytes Generator</h3>
                  <p>
                    Display byte sequences in hex, decimal, octal or binary.
                  </p>
                </a>
                <a
                  className="tile"
                  href="hash-generator.html"
                  data-find="Developer tools checksum md5 sha256"
                >
                  <div className="ctop">
                    <span className="badgeIcon b7">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M10 3 6 21M18 3l-4 18M3 9h18M3 15h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Hash Generator</h3>
                  <p>
                    Calculate SHA-256, SHA-512 and other text digests or
                    checksums.
                  </p>
                </a>
                <a
                  className="tile"
                  href="uuid-generator.html"
                  data-find="Developer tools guid"
                >
                  <div className="ctop">
                    <span className="badgeIcon b7">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>UUID Generator</h3>
                  <p>
                    Create random UUID v4 values or named v3 and v5 identifiers.
                  </p>
                </a>
              </div>
            </section>
          </div>
          <p className="empty" hidden>
            {"No matching tools. "}
            <a href="index.html#search">Search all 47 tools →</a>
          </p>
        </div>
      </main>
    </>
  );
}
