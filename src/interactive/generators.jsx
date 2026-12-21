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
            <span>Data generators</span>
          </div>
          <div className="category">
            <h1>Data generators</h1>
            <p>
              Browse 28 generators for sample product codes, addresses, dates,
              passwords and developer data.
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
            <h2>All generators</h2>
            <span id="count" aria-live="polite">
              28 tools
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
            <a className="chip " href="developers.html">
              Developer tools
            </a>
            <a
              className="chip active"
              aria-current="page"
              href="generators.html"
            >
              All generators
            </a>
          </div>
          <div>
            <section className="group">
              <h2 className="sectionName">
                <a href="numbers.html">
                  {"Numbers & identifiers "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>10</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="ean-generator.html"
                  data-find="Numbers & identifiers barcode gtin ean8 ean13"
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                  href="isbn-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 20V5q0-2 3-2h11v17H5q0-3 3-3h11M9 7h6" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>ISBN Generator</h3>
                  <p>Create ISBN-10 or ISBN-13 examples for book catalogues.</p>
                </a>
                <a
                  className="tile"
                  href="asin-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon ba">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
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
                <a
                  className="tile"
                  href="random-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>Random Number Generator</h3>
                  <p>Pick integers within an inclusive range.</p>
                </a>
                <a
                  className="tile"
                  href="fixed-length-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>Fixed-Length Number Generator</h3>
                  <p>Create numeric strings with an exact digit count.</p>
                </a>
                <a
                  className="tile"
                  href="decimal-number.html"
                  data-find="Numbers & identifiers floating point"
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>Decimal Number Generator</h3>
                  <p>Generate random floats with up to six decimal places.</p>
                </a>
                <a
                  className="tile"
                  href="prime-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>Prime Number Generator</h3>
                  <p>Sample prime numbers within a chosen interval.</p>
                </a>
                <a
                  className="tile"
                  href="pin-generator.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>PIN Generator</h3>
                  <p>Generate numeric samples with four to twelve digits.</p>
                </a>
                <a
                  className="tile"
                  href="wps-number.html"
                  data-find="Numbers & identifiers "
                >
                  <div className="ctop">
                    <span className="badgeIcon b4">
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
                  <h3>WPS Number Generator</h3>
                  <p>
                    Create eight-digit WPS samples or ten-digit test numbers.
                  </p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="addresses.html">
                  {"Addresses & networks "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>7</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="address-generator.html"
                  data-find="Addresses & networks "
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Address Generator</h3>
                  <p>
                    Make fictional street addresses with sample postal details.
                  </p>
                </a>
                <a
                  className="tile"
                  href="city-address.html"
                  data-find="Addresses & networks "
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>City Address Generator</h3>
                  <p>
                    Sample cities, regions and postal codes with optional
                    coordinates.
                  </p>
                </a>
                <a
                  className="tile"
                  href="coin-address.html"
                  data-find="Addresses & networks "
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M9 7h7M9 10h7m-6-3q8 3 0 6l5 5" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Coin Address Generator</h3>
                  <p>Create Bitcoin or Litecoin testnet address samples.</p>
                </a>
                <a
                  className="tile"
                  href="ip-generator.html"
                  data-find="Addresses & networks "
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>IP Address Generator</h3>
                  <p>
                    Generate IPv4, IPv6, private or documentation addresses.
                  </p>
                </a>
                <a
                  className="tile"
                  href="my-ip.html"
                  data-find="Addresses & networks "
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2q-8 10 0 20 8-10 0-20" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>My Public IP</h3>
                  <p>Check your visible internet address using ipify.</p>
                </a>
                <a
                  className="tile"
                  href="mac-generator.html"
                  data-find="Addresses & networks oui"
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>MAC Address Generator</h3>
                  <p>
                    Create sample MAC addresses with a chosen separator or
                    vendor.
                  </p>
                </a>
                <a
                  className="tile"
                  href="mac-vendor.html"
                  data-find="Addresses & networks oui"
                >
                  <div className="ctop">
                    <span className="badgeIcon b5">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>MAC Vendor Lookup</h3>
                  <p>Look up an organisation using its IEEE MA-L prefix.</p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="dates.html">
                  {"Date & time "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>3</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="date-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5h18v16H3zM7 3v4M17 3v4M3 11h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Date Generator</h3>
                  <p>Sample past or future dates in eleven formats.</p>
                </a>
                <a
                  className="tile"
                  href="date-time-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 5h18v16H3zM7 3v4M17 3v4M3 11h18" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Date and Time Generator</h3>
                  <p>Generate timestamps with 12-hour or 24-hour time.</p>
                </a>
                <a
                  className="tile"
                  href="time-generator.html"
                  data-find="Date & time "
                >
                  <div className="ctop">
                    <span className="badgeIcon b6">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Random Time Generator</h3>
                  <p>Sample clock times within a daily window.</p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="developers.html">
                  {"Developer tools "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>8</span>
              </h2>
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
