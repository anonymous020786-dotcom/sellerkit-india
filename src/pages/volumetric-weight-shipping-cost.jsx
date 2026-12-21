export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / "}
          <a href="blog.html">Blog</a>
          {" / Shipping"}
        </div>
        <div className="edHero">
          <div className="eyebrow">Shipping</div>
          <h1>When a smaller box reduces your shipping bill</h1>
          <p>
            Calculate volumetric weight, round up to the courier slab and
            compare two cartons to see whether a packaging change will actually
            save money.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Measure a parcel ready to dispatch</h2>
              <p>
                Weigh the packed product with padding, tape and outer carton.
                Measure the widest outside dimensions. The size printed on the
                carton may describe the inside, which can make your estimate too
                low.
              </p>
              <p>
                Look up the divisor and slab rules in your courier agreement. In
                this example the divisor is 5,000 cubic centimetres per
                kilogram. The carrier charges ₹45 for each 0.5 kg slab. Your
                quote may use different rates for the first and later slabs.
              </p>
            </section>
            <section id="part-1">
              <h2>Compare two cartons</h2>
              <p>
                The item weighs 1.1 kg packed. A 30 × 20 × 15 cm carton gives
                9,000 ÷ 5,000 = 1.8 kg by volume. Reducing the height to 12 cm
                gives 1.44 kg. In both cases the volumetric figure exceeds the
                scale reading.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Parcel measurement</th>
                    <th>Original</th>
                    <th>Smaller</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Height</td>
                    <td>15 cm</td>
                    <td>12 cm</td>
                  </tr>
                  <tr>
                    <td>Volume weight</td>
                    <td>1.8 kg</td>
                    <td>1.44 kg</td>
                  </tr>
                  <tr>
                    <td>Billed weight</td>
                    <td>2 kg</td>
                    <td>1.5 kg</td>
                  </tr>
                  <tr>
                    <td>Sample freight</td>
                    <td>₹180</td>
                    <td>₹135</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-3">
              <h2>Find the point where the slab changes</h2>
              <p>
                With the same length and width, 12.5 cm is the maximum height
                for a 1.5 kg volume weight under these assumptions. A 13 cm
                carton would still be billed at 2 kg. A smaller box only saves
                freight if it crosses a billing threshold.
              </p>
            </section>
            <section id="part-4">
              <h2>Check the real saving</h2>
              <p>
                If the smaller carton costs ₹8 extra, the saving falls to ₹37
                per order before any change in damage rates. Pack a small trial
                batch, inspect the courier’s billed measurements and review
                damage reports before buying cartons in bulk. For a
                marketplace-specific comparison, repeat the test using its
                fulfilment and delivery settings.
              </p>
            </section>
            <a className="try" href="shipping-calculator.html">
              Compare parcel weights →
            </a>
          </article>
          <div>
            <div className="stat art3">
              <span>₹45</span>
              <small>illustrative freight saving per box</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Measure a parcel ready to dispatch</a>
              <a href="#part-1">Compare two cartons</a>
              <a href="#part-3">Find the point where the slab changes</a>
              <a href="#part-4">Check the real saving</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
          <div className="articles">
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
          </div>
        </section>
      </main>
    </>
  );
}
