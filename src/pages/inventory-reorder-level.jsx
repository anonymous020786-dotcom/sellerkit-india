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
          <h1>How to set a reorder level for each SKU</h1>
          <p>
            Use daily unit sales, supplier lead time and a small buffer to set
            low-stock alerts. See how open orders affect available stock and
            when to restock.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Start with daily demand</h2>
              <p>
                A bestseller and a slow-moving colour should rarely share the
                same stock alert. Review delivered units for one SKU over a
                period when the product was available. A week spent out of stock
                can make normal demand look artificially low.
              </p>
              <p>
                Suppose you sold 90 units in 30 stocked days. That is three
                units per day. Your supplier normally needs six days from
                confirmation to receipt, and you want two extra days of cover.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Input</th>
                    <th>Calculation</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Expected demand during lead time</td>
                    <td>3 × 6 = 18 units</td>
                  </tr>
                  <tr>
                    <td>Extra cover</td>
                    <td>3 × 2 = 6 units</td>
                  </tr>
                  <tr>
                    <td>Reorder level</td>
                    <td>18 + 6 = 24 units</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-2">
              <h2>Use available stock for the alert</h2>
              <p>
                If 30 units are on the shelf and eight belong to pending orders,
                only 22 remain for new buyers. An alert set to 24 should already
                be visible. Check outstanding purchase orders before placing
                another one. A reorder point tells you when to review supply,
                not exactly how many units to buy.
              </p>
            </section>
            <section id="part-3">
              <h2>Record replenishment once</h2>
              <p>
                {"Use "}
                <a href="inventory.html">Inventory Manager</a>
                {
                  " to add the newly received quantity. If 40 units arrive when 22 are available, availability becomes 62 provided there are no other movements. Entering 62 as the restock amount would inflate the total."
                }
              </p>
            </section>
            <section id="part-4">
              <h2>Review after a busy period</h2>
              <p>
                When a festival sale or supplier delay changes the pattern,
                recalculate daily demand and lead time. Keep an Excel backup
                before bulk edits. For a returned product that cannot be resold,
                reconcile the physical count because the tracker automatically
                releases returned units.
              </p>
            </section>
            <a className="try" href="low-stock.html">
              Review low-stock alerts →
            </a>
          </article>
          <div>
            <div className="stat art4">
              <span>24 units</span>
              <small>sample reorder threshold</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Start with daily demand</a>
              <a href="#part-2">Use available stock for the alert</a>
              <a href="#part-3">Record replenishment once</a>
              <a href="#part-4">Review after a busy period</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
          <div className="articles">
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
          </div>
        </section>
      </main>
    </>
  );
}
