export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / "}
          <a href="blog.html">Blog</a>
          {" / GST"}
        </div>
        <div className="edHero">
          <div className="eyebrow">GST</div>
          <h1>GST-inclusive prices and invoices for online orders</h1>
          <p>
            Learn how to extract GST from an inclusive selling price, check
            invoice line totals and avoid counting the tax twice in a seller
            profit report.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Identify which price you have</h2>
              <p>
                A catalogue may show the final price paid by the buyer while an
                invoice form asks for a unit price before tax. Check the field
                label before copying a number. Adding GST to an already
                inclusive amount will overstate the total.
              </p>
              <p>
                For an inclusive price, divide by one plus the tax rate
                expressed as a decimal. For a price before GST, multiply the
                base by the rate to calculate tax. Use the applicable rate for
                the actual product. The 18% rate below is an arithmetic example.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Two units at ₹590 each</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Customer payment</td>
                    <td>₹1,180</td>
                  </tr>
                  <tr>
                    <td>Taxable value, ₹1,180 ÷ 1.18</td>
                    <td>₹1,000</td>
                  </tr>
                  <tr>
                    <td>GST component</td>
                    <td>₹180</td>
                  </tr>
                  <tr>
                    <td>Unit price before GST</td>
                    <td>₹500</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-2">
              <h2>Move the figures into an invoice</h2>
              <p>
                {"In the "}
                <a href="gst-invoice.html">invoice generator</a>, enter two
                units at ₹500 before tax with the example 18% rate. The preview
                should show ₹1,180 in total. For the simple local split
                illustrated by the tool, the two tax amounts would be ₹90 each.
                Check the actual place of supply and tax treatment before
                issuing anything.
              </p>
            </section>
            <section id="part-3">
              <h2>Reconcile the sale</h2>
              <p>
                The marketplace profit calculator asks for the inclusive sale
                price, so enter ₹1,180 there. The order tracker asks for a unit
                sale excluding GST, so use ₹500 and quantity two. The two tools
                start with different fields but should agree on ₹1,000 in
                pre-tax sales.
              </p>
            </section>
            <section id="part-4">
              <h2>Check exceptions separately</h2>
              <p>
                {
                  "If an order contains items with different rates, calculate each line separately. Check rounding against the invoice and retain the original sale and adjustment records. Review the "
                }
                <a href="https://cbic-gst.gov.in/gst-invoice-rules.html">
                  CBIC invoice information
                </a>
                {
                  " for the underlying particulars. Confirm classification, e-invoicing and any special requirements with a qualified adviser."
                }
              </p>
            </section>
            <a className="try" href="gst-calculator.html">
              Check a GST amount →
            </a>
          </article>
          <div>
            <div className="stat art2">
              <span>₹1,000</span>
              <small>taxable value of a ₹1,180 example</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Identify which price you have</a>
              <a href="#part-2">Move the figures into an invoice</a>
              <a href="#part-3">Reconcile the sale</a>
              <a href="#part-4">Check exceptions separately</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
          <div className="articles">
            <a
              className="postCard"
              data-topic="Shipping"
              href="volumetric-weight-shipping-cost.html"
            >
              <div className="stat art3">
                <span>₹45</span>
                <small>illustrative freight saving per box</small>
              </div>
              <div className="story">
                <b>Shipping</b>
                <h3>When a smaller box reduces your shipping bill</h3>
                <p>
                  Calculate volumetric weight, round up to the courier slab and
                  compare two cartons to see whether a packaging change will
                  actually save money.
                </p>
                <span>Read guide →</span>
              </div>
            </a>
            <a
              className="postCard"
              data-topic="Inventory"
              href="inventory-reorder-level.html"
            >
              <div className="stat art4">
                <span>24 units</span>
                <small>sample reorder threshold</small>
              </div>
              <div className="story">
                <b>Inventory</b>
                <h3>How to set a reorder level for each SKU</h3>
                <p>
                  Use daily unit sales, supplier lead time and a small buffer to
                  set low-stock alerts. See how open orders affect available
                  stock and when to restock.
                </p>
                <span>Read guide →</span>
              </div>
            </a>
            <a
              className="postCard"
              data-topic="Inventory"
              href="sku-and-barcode-system.html"
            >
              <div className="stat art5">
                <span>12 labels</span>
                <small>one for each colour and size</small>
              </div>
              <div className="story">
                <b>Inventory</b>
                <h3>How to create SKUs and barcode labels for variants</h3>
                <p>
                  Plan a short SKU format for colour and size variants, keep
                  product identifiers separate and print a small barcode batch
                  before rolling it out.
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
