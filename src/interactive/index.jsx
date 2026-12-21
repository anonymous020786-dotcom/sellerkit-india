import { useSearch } from "../useSearch.js";
export default function Page() {
  const search = useSearch(false);
  return (
    <>
      <main id="site">
        <div className="heroBox">
          <div className="wrap">
            <div className="copy">
              <div className="eyebrow">
                <i className="tricolour" />
                Made for India
              </div>
              <h1>
                Free tools for
                <br />
                <span>Indian sellers.</span>
              </h1>
              <p>
                Calculate marketplace fees, create GST invoices and manage your
                store. All in your browser.
              </p>
              <form
                className="searchbox"
                role="search"
                onSubmit={search.submit}
              >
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
              <div className="quick">
                {"Popular "}
                <a href="amazon-profit.html">Amazon profit</a>
                <a href="gst-invoice.html">GST invoice</a>
                <a href="bulk-barcodes.html">Barcodes</a>
              </div>
            </div>
            <svg className="heroArt" viewBox="0 0 500 380" aria-hidden="true">
              <defs>
                <linearGradient id="front" x2=".25" y2="1">
                  <stop stop-color="#679aff" />
                  <stop offset="1" stop-color="#315ee0" />
                </linearGradient>
                <linearGradient id="side" x2="1" y2="1">
                  <stop stop-color="#285de8" />
                  <stop offset="1" stop-color="#173ba5" />
                </linearGradient>
                <linearGradient id="lid" x2="1" y2=".3">
                  <stop stop-color="#accbff" />
                  <stop offset="1" stop-color="#74a6ff" />
                </linearGradient>
                <linearGradient id="gold" x2=".6" y2="1">
                  <stop stop-color="#ffe2a1" />
                  <stop offset="1" stop-color="#ffac3a" />
                </linearGradient>
                <filter id="shade" x="-60%" y="-60%" width="230%" height="230%">
                  <fedropshadow
                    dx="0"
                    dy="12"
                    stdDeviation="10"
                    flood-color="#173573"
                    flood-opacity=".16"
                  />
                </filter>
                <pattern
                  id="dots"
                  width="16"
                  height="16"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="4" cy="4" r="1.7" fill="#779af0" opacity=".5" />
                </pattern>
              </defs>
              <circle cx="264" cy="190" r="160" fill="#c6d8ff" opacity=".58" />
              <circle
                cx="264"
                cy="190"
                r="180"
                stroke="#a8c1ff"
                stroke-dasharray="5 9"
                fill="none"
              />
              <rect x="345" y="38" width="110" height="90" fill="url(#dots)" />
              <rect x="33" y="230" width="95" height="90" fill="url(#dots)" />
              <g filter="url(#shade)">
                <path
                  fill="url(#front)"
                  d="M114 142l144 63v146l-137-62q-7-3-7-11z"
                />
                <path
                  fill="url(#side)"
                  d="M258 205l143-63v136q0 8-7 11l-136 62z"
                />
                <path fill="url(#lid)" d="M114 142l146-60 141 60-143 64z" />
                <path
                  fill="#fff"
                  opacity=".86"
                  d="M167 120l39-16 143 61-39 18z"
                />
                <path
                  fill="#bdd6ff"
                  d="M310 183l39-18v58l-8-2-6 8-6-3-9 9-10-1z"
                />
                <path
                  d="M115 142l143 64 142-64M258 206v143"
                  stroke="#fff"
                  stroke-opacity=".34"
                  fill="none"
                  strokeWidth="2"
                />
                <g transform="matrix(1 .44 0 1 136 205)">
                  <rect width="86" height="64" rx="6" fill="#fff" />
                  <path stroke="#7689ac" strokeWidth="4" d="M9 13H57M9 22H36" />
                  <path
                    stroke="#203457"
                    strokeWidth="24"
                    stroke-dasharray="3 2 1 2 4 3 2 1"
                    d="M10 43H76"
                  />
                </g>
                <path
                  stroke="#c6d9ff"
                  strokeWidth="4"
                  fill="none"
                  d="M345 289l32-14m-25 1v-24l-6 9m6-9 6 4m10 13v-24l-6 9m6-9 6 4"
                />
              </g>
              <g
                transform="translate(46 52) rotate(-9 77 53)"
                filter="url(#shade)"
              >
                <rect width="161" height="111" rx="17" fill="white" />
                <path
                  stroke="#dee8fc"
                  strokeWidth="15"
                  d="M26 84v-21m26 21V46m26 38V60m26 24V39m26 45V26"
                />
                <path
                  d="M20 64L54 37l25 12 52-31m-19-1 20 1-5 19"
                  fill="none"
                  stroke="#0cae8d"
                  strokeWidth="6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </g>
              <g transform="translate(374 69) rotate(12)" filter="url(#shade)">
                <circle cx="31" cy="30" r="42" fill="#da8114" />
                <circle cx="28" cy="25" r="42" fill="url(#gold)" />
                <circle
                  cx="28"
                  cy="25"
                  r="34"
                  fill="none"
                  stroke="#f9a323"
                  strokeWidth="3"
                />
                <path
                  d="M15 6h28M14 16h28M22 6q21 1 12 15-4 6-18 6l20 19"
                  stroke="#9c5309"
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
              <g transform="translate(357 234) rotate(9)" filter="url(#shade)">
                <rect width="105" height="87" rx="16" fill="white" />
                <circle cx="52" cy="43" r="28" fill="#15b492" />
                <path
                  d="M39 43l9 9 17-19"
                  stroke="#fff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              </g>
              <path
                d="M267 23l4 12 12 4-12 4-4 12-4-12-12-4 12-4zM61 181l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"
                fill="#4a79fc"
              />
            </svg>
          </div>
        </div>
        <div className="directory wrap" id="everything">
          <div className="dirHead">
            <h2>Explore all tools</h2>
            <span id="count" aria-live="polite">
              47 tools
            </span>
          </div>
          <div className="filters">
            <a
              className="chip active"
              aria-current="page"
              href="index.html#everything"
            >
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
            <a className="chip " href="generators.html">
              All generators
            </a>
          </div>
          <div>
            <section className="group">
              <h2 className="sectionName">
                <a href="marketplaces.html">
                  {"Marketplace tools "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>6</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="amazon-profit.html"
                  data-find="Marketplace tools "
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
                  <h3>Amazon India Profit Calculator</h3>
                  <p>
                    Estimate Easy Ship charges, referral fees and profit after
                    GST.
                  </p>
                </a>
                <a
                  className="tile"
                  href="flipkart-profit.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon bf">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M14 11h-4v7m0-4h3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Flipkart Profit Calculator</h3>
                  <p>
                    Compare shipping zones, collection fees and fulfilment
                    costs.
                  </p>
                </a>
                <a
                  className="tile"
                  href="meesho-profit.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon bm">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 8h18l-1 13H4zM8 10V6a4 4 0 0 1 8 0v4M8 18v-5q2-3 4 0v5m0-5q2-3 4 0v5" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Meesho Profit Calculator</h3>
                  <p>
                    Calculate your payout after logistics, packaging and tax.
                  </p>
                </a>
                <a
                  className="tile"
                  href="compare-marketplaces.html"
                  data-find="Marketplace tools "
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M4 7h16l-4-4m4 14H4l4 4" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Marketplace Comparison</h3>
                  <p>Compare the same SKU on Amazon, Flipkart and Meesho.</p>
                </a>
                <a
                  className="tile"
                  href="returns-rto.html"
                  data-find="Marketplace tools return to origin cod"
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M9 4 3 10l6 6M3 10h11a5 5 0 0 1 0 10h-2" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>{"Returns & RTO Calculator"}</h3>
                  <p>
                    Estimate the impact of failed deliveries and customer
                    returns.
                  </p>
                </a>
                <a
                  className="tile"
                  href="bulk-sku-profit.html"
                  data-find="Marketplace tools excel csv"
                >
                  <div className="ctop">
                    <span className="badgeIcon b0">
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
                  <h3>Bulk SKU Profit Checker</h3>
                  <p>
                    Import CSV rows to find low-margin and loss-making products.
                  </p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="calculators.html">
                  {"Seller calculators "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>5</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="profit-calculator.html"
                  data-find="Seller calculators "
                >
                  <div className="ctop">
                    <span className="badgeIcon b1">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3v18h18M7 15l5-6 4 3 5-7" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Profit Calculator</h3>
                  <p>
                    Find per-unit profit, sales margin and return on investment.
                  </p>
                </a>
                <a
                  className="tile"
                  href="gst-calculator.html"
                  data-find="Seller calculators goods services tax"
                >
                  <div className="ctop">
                    <span className="badgeIcon b1">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 4h6m-6 4h3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>GST Calculator</h3>
                  <p>
                    Add GST to a base price or extract tax from an inclusive
                    price.
                  </p>
                </a>
                <a
                  className="tile"
                  href="selling-price.html"
                  data-find="Seller calculators "
                >
                  <div className="ctop">
                    <span className="badgeIcon b1">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h9l10 10-9 9L3 12zM8 8h.1" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Selling Price Calculator</h3>
                  <p>
                    Set a target profit margin and see your break-even price.
                  </p>
                </a>
                <a
                  className="tile"
                  href="shipping-calculator.html"
                  data-find="Seller calculators "
                >
                  <div className="ctop">
                    <span className="badgeIcon b1">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Shipping Calculator</h3>
                  <p>
                    Compare actual and volumetric weight to estimate freight.
                  </p>
                </a>
                <a
                  className="tile"
                  href="discount-calculator.html"
                  data-find="Seller calculators "
                >
                  <div className="ctop">
                    <span className="badgeIcon b1">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 19 19 5M4 7a3 3 0 1 0 6 0 3 3 0 1 0-6 0m10 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Discount Calculator</h3>
                  <p>
                    Check sale prices after a percentage discount and coupon.
                  </p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="documents.html">
                  {"Invoices & labels "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>4</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="gst-invoice.html"
                  data-find="Invoices & labels tax pdf hsn sac billing"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 2h14v20l-3-2-4 2-4-2-3 2zM9 7h6m-6 4h6m-6 4h3" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>GST Invoice Generator</h3>
                  <p>
                    Prepare a domestic GST invoice with itemised taxes and an A4
                    PDF.
                  </p>
                </a>
                <a
                  className="tile"
                  href="bulk-barcodes.html"
                  data-find="Invoices & labels code128 barcode sticker ean8 ean13"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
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
                  <h3>Bulk Barcode Generator</h3>
                  <p>Print Code 128, EAN-8 and EAN-13 labels on A4 sheets.</p>
                </a>
                <a
                  className="tile"
                  href="sku-generator.html"
                  data-find="Invoices & labels "
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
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
                  <h3>SKU Generator</h3>
                  <p>
                    Build product codes from brand, colour and size variants.
                  </p>
                </a>
                <a
                  className="tile"
                  href="shipping-label.html"
                  data-find="Invoices & labels awb courier address"
                >
                  <div className="ctop">
                    <span className="badgeIcon b2">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Shipping Label Maker</h3>
                  <p>Print 4 × 6 inch labels for prepaid and COD orders.</p>
                </a>
              </div>
            </section>
            <section className="group">
              <h2 className="sectionName">
                <a href="store.html">
                  {"Store management "}
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 12h14m-6-6 6 6-6 6" />
                  </svg>
                </a>
                <span>4</span>
              </h2>
              <div className="toolGrid">
                <a
                  className="tile"
                  href="inventory.html"
                  data-find="Store management stock warehouse excel inventory sku"
                >
                  <div className="ctop">
                    <span className="badgeIcon b3">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10M7 4.5l10 5v4" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Inventory Manager</h3>
                  <p>
                    Track quantities, unit costs, receipts and available stock.
                  </p>
                </a>
                <a
                  className="tile"
                  href="orders.html"
                  data-find="Store management awb excel"
                >
                  <div className="ctop">
                    <span className="badgeIcon b3">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M2 16V5h13v11H9m6-8h4l3 5v3h-2M4 17a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0m11 0a2.5 2.5 0 1 0 5 0 2.5 2.5 0 1 0-5 0" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Order Tracker</h3>
                  <p>
                    Track order status, courier IDs, charges and delivery dates.
                  </p>
                </a>
                <a
                  className="tile"
                  href="low-stock.html"
                  data-find="Store management "
                >
                  <div className="ctop">
                    <span className="badgeIcon b3">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M5 10a7 7 0 1 1 14 0v4l2 4H3l2-4zM10 21h4" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>Low Stock Alerts</h3>
                  <p>See which SKUs have reached their reorder level.</p>
                </a>
                <a
                  className="tile"
                  href="daily-reports.html"
                  data-find="Store management profit loss excel"
                >
                  <div className="ctop">
                    <span className="badgeIcon b3">
                      <svg
                        className="ic"
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3v18h18M7 15l5-6 4 3 5-7" />
                      </svg>
                    </span>
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M5 19 19 5M7 5h12v12" />
                    </svg>
                  </div>
                  <h3>{"Daily Sales & Profit Report"}</h3>
                  <p>Review revenue, units sold, charges and profit by date.</p>
                </a>
              </div>
            </section>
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
        <section className="wrap highlights">
          <div className="dirHead">
            <h2>Seller guides</h2>
            <a href="blog.html">See all articles →</a>
          </div>
          <div className="articles">
            <a
              className="postCard"
              data-topic="Pricing"
              href="marketplace-profit-per-order.html"
            >
              <div className="stat art0">
                <span>₹144</span>
                <small>profit on a ₹944 sale</small>
              </div>
              <div className="story">
                <b>Pricing</b>
                <h3>
                  How to calculate profit per order on Indian marketplaces
                </h3>
                <p>
                  Compare Amazon India, Flipkart and Meesho costs using one
                  worked order. Separate GST, fees, freight and product cost
                  before setting a selling price.
                </p>
                <span>Read guide →</span>
              </div>
            </a>
            <a
              className="postCard"
              data-topic="Returns"
              href="reduce-rto-costs.html"
            >
              <div className="stat art1">
                <span>₹12,720</span>
                <small>expected profit on 100 shipments</small>
              </div>
              <div className="story">
                <b>Returns</b>
                <h3>How to calculate the cost of RTO and customer returns</h3>
                <p>
                  Estimate profit after return to origin and post-delivery
                  returns. See which costs to include and how to compare COD and
                  prepaid batches fairly.
                </p>
                <span>Read guide →</span>
              </div>
            </a>
            <a
              className="postCard"
              data-topic="GST"
              href="gst-inclusive-pricing-invoices.html"
            >
              <div className="stat art2">
                <span>₹1,000</span>
                <small>taxable value of a ₹1,180 example</small>
              </div>
              <div className="story">
                <b>GST</b>
                <h3>GST-inclusive prices and invoices for online orders</h3>
                <p>
                  Learn how to extract GST from an inclusive selling price,
                  check invoice line totals and avoid counting the tax twice in
                  a seller profit report.
                </p>
                <span>Read guide →</span>
              </div>
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
