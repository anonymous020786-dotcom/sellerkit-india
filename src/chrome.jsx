export default [
  () => (
    <>
      <header className="siteHead">
        <div className="wrap">
          <a className="wordmark" href="index.html">
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path
                fill="#245dea"
                d="M2 11 20 1l18 10-18 10zM2 15l16 9v15L2 30z"
              />
              <path fill="#528dff" d="m22 24 16-9v15l-16 9z" />
              <path stroke="white" strokeWidth="3" d="m11 6 17 10v7" />
            </svg>
            <span>
              Seller<em>Kit</em>
            </span>
          </a>
          <div className="headlinks">
            <a href="index.html#everything">All tools</a>
            <a href="generators.html">Generators</a>
            <a href="documents.html">{"Invoices & labels"}</a>
            <a className="blogNav" href="blog.html">
              Blog
            </a>
            <a
              className="finder"
              aria-label="Search all tools"
              href="index.html#search"
            >
              <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0M15 15l6 6" />
              </svg>
              <span>Search</span>
            </a>
            <a href="inventory.html" className="manage">
              {"My store "}
              <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </header>
    </>
  ),
  () => (
    <>
      <footer className="end siteFoot">
        <div className="wrap">
          <div>
            <b>SellerKit India</b>
            <p>Tools and practical guides for Indian ecommerce sellers.</p>
          </div>
          <div>
            <strong>Explore</strong>
            <a href="index.html#everything">All tools</a>
            <a href="store.html">My store</a>
            <a href="blog.html">Seller blog</a>
          </div>
          <div>
            <strong>SellerKit</strong>
            <a href="about-us.html">About Us</a>
            <a href="contact-us.html">Contact Us</a>
            <a href="#top">Back to top ↑</a>
          </div>
          <div>
            <strong>Policies</strong>
            <a href="privacy-policy.html">Privacy Policy</a>
            <a href="terms-and-conditions.html">Terms and Conditions</a>
            <a href="disclaimer.html">Disclaimer</a>
          </div>
        </div>
      </footer>
    </>
  ),
];
