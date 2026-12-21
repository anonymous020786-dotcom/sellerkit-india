export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / "}
          <a href="blog.html">Blog</a>
          {" / Inventory"}
        </div>
        <div className="edHero">
          <div className="eyebrow">Inventory</div>
          <h1>How to create SKUs and barcode labels for variants</h1>
          <p>
            Plan a short SKU format for colour and size variants, keep product
            identifiers separate and print a small barcode batch before rolling
            it out.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Start with the picking shelf</h2>
              <p>
                Imagine two T-shirts with the same product title but different
                colours and sizes. A picker needs to see the distinguishing
                details quickly. Put those details in the same order across the
                range, and keep a short reference list of approved
                abbreviations.
              </p>
              <p>
                A small clothing brand could use a brand code, product, colour,
                size and sequence. Avoid putting a selling price or changing
                warehouse location in the permanent identifier. Those details
                are easier to update in separate fields.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Variant</th>
                    <th>Internal SKU</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Blue, small</td>
                    <td>IND-TEE-BLU-S-001</td>
                  </tr>
                  <tr>
                    <td>Blue, medium</td>
                    <td>IND-TEE-BLU-M-002</td>
                  </tr>
                  <tr>
                    <td>Red, small</td>
                    <td>IND-TEE-RED-S-003</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-2">
              <h2>Separate the stock code from the listing ID</h2>
              <p>
                Keep your own SKU, the marketplace listing reference and any
                assigned product barcode in separate columns. The same stock
                item can appear on multiple channels. Mapping each listing to
                the same internal code makes it easier to match order lines and
                stock counts.
              </p>
            </section>
            <section id="part-3">
              <h2>Run a small print test</h2>
              <p>
                {
                  "Three colours and four sizes create 12 variants. Ask for one label per variant first. Use the "
                }
                <a href="bulk-barcodes.html">barcode maker</a>
                {
                  " to print the short internal codes as Code 128. Check that the code is readable at actual size and that scanning returns the exact SKU, including hyphens."
                }
              </p>
            </section>
            <section id="part-4">
              <h2>Check the catalogue before expanding</h2>
              <p>
                Search for duplicate codes before importing the next batch and
                choose the next unused sequence. A spreadsheet text column
                preserves identifiers with leading zeros. If a marketplace
                requires an assigned EAN, use the identifier for that product.
                Synthetic codes belong in a test catalogue.
              </p>
            </section>
            <a className="try" href="sku-generator.html">
              Build a SKU list →
            </a>
          </article>
          <div>
            <div className="stat art5">
              <span>12 labels</span>
              <small>one for each colour and size</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Start with the picking shelf</a>
              <a href="#part-2">Separate the stock code from the listing ID</a>
              <a href="#part-3">Run a small print test</a>
              <a href="#part-4">Check the catalogue before expanding</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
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
