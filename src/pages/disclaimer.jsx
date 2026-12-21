export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / Calculator and Content Disclaimer"}
        </div>
        <div className="edHero">
          <div className="eyebrow">
            {"Last updated · "}
            <time datetime="2026-12-21">21 December 2026</time>
          </div>
          <h1>Disclaimer</h1>
          <p>
            Understand the limits of SellerKit India fee estimates, GST
            documents, sample identifiers, shipping labels and ecommerce
            articles.
          </p>
        </div>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Marketplace fees and profitability</h2>
              <p>
                SellerKit India provides estimates and educational examples.
                Your marketplace statement may reflect a different category,
                fulfilment programme, tax treatment, promotion or
                account-specific charge. Check the applicable rate card and
                reconcile an actual order before making pricing decisions.
              </p>
              <p>
                {"For reference, review the "}
                <a
                  href="https://sell.amazon.in/fees-and-pricing"
                  rel="noreferrer"
                >
                  Amazon India fee schedule
                </a>
                {" and "}
                <a
                  href="https://seller.flipkart.com/fees-and-commission"
                  rel="noreferrer"
                >
                  Flipkart fee information
                </a>
                . Use your seller panel for individual quotes.
              </p>
            </section>
            <section id="part-1">
              <h2>GST and business decisions</h2>
              <p>
                {
                  "A calculation or PDF cannot determine your tax classification, registration status, input credit eligibility or legal obligations. The invoice generator does not obtain an IRN, apply a digital signature or submit a return. Check "
                }
                <a
                  href="https://cbic-gst.gov.in/gst-invoice-rules.html"
                  rel="noreferrer"
                >
                  CBIC invoice information
                </a>
                {
                  " and consult a qualified professional for your circumstances."
                }
              </p>
            </section>
            <section id="part-2">
              <h2>Shipping and product identifiers</h2>
              <p>
                Creating a shipping label does not book transport. Use an
                authorised tracking ID and any label required by the carrier.
                Sample EANs, ISBNs, ASINs, addresses and device identifiers may
                coincide with real records. A valid format or checksum does not
                give you the right to use a code commercially.
              </p>
            </section>
            <section id="part-3">
              <h2>Store records and reports</h2>
              <p>
                Stock and sales reports reflect the data and statuses entered in
                this browser. Missing costs or late status changes can change
                the result. Reconcile reports against your accounts, returns and
                physical stock. Keep backups outside the browser.
              </p>
            </section>
            <section id="part-4">
              <h2>Independence and corrections</h2>
              <p>
                {
                  "References to marketplaces and other brands describe the tools’ intended use. They do not imply endorsement. If an example or calculation appears incorrect, "
                }
                <a href="contact-us.html">report the issue</a>
                {" with a redacted example."}
              </p>
            </section>
          </article>
          <aside className="side">
            <b>On this page</b>
            <a href="#part-0">Marketplace fees and profitability</a>
            <a href="#part-1">GST and business decisions</a>
            <a href="#part-2">Shipping and product identifiers</a>
            <a href="#part-3">Store records and reports</a>
            <a href="#part-4">Independence and corrections</a>
          </aside>
        </div>
      </main>
    </>
  );
}
