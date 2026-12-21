export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / "}
          <a href="blog.html">Blog</a>
          {" / Returns"}
        </div>
        <div className="edHero">
          <div className="eyebrow">Returns</div>
          <h1>How to calculate the cost of RTO and customer returns</h1>
          <p>
            Estimate profit after return to origin and post-delivery returns.
            See which costs to include and how to compare COD and prepaid
            batches fairly.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Separate two kinds of failed sales</h2>
              <p>
                A parcel sent back before delivery is a return to origin, or
                RTO. A buyer who sends an item back after accepting it creates a
                customer return. The distinction matters because only delivered
                orders can become customer returns.
              </p>
              <p>
                Take a batch old enough for the return window to close. Group it
                by payment method and delivery zone. Comparing yesterday’s COD
                shipments with last month’s completed prepaid orders gives the
                newer batch less time to record problems.
              </p>
            </section>
            <section id="part-1">
              <h2>Count kept orders first</h2>
              <p>
                Imagine 100 dispatches. Ten come back undelivered. Of the 90
                deliveries, nine are returned by customers. That makes the
                customer return rate 9 ÷ 90, or 10%. You keep 81 sales.
                Subtracting both 10% rates from 100 would wrongly leave 80.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Outcome</th>
                    <th>Contribution</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>81 kept orders × ₹180</td>
                    <td>₹14,580</td>
                  </tr>
                  <tr>
                    <td>10 RTOs × ₹96 loss</td>
                    <td>−₹960</td>
                  </tr>
                  <tr>
                    <td>9 returns × ₹100 loss</td>
                    <td>−₹900</td>
                  </tr>
                  <tr>
                    <td>Net for 100 dispatches</td>
                    <td>₹12,720</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-3">
              <h2>Price the loss on each outcome</h2>
              <p>
                Count non-refundable freight, packaging, handling and any damage
                that reduces resale value. A sealed unit that goes straight back
                into stock usually has a different loss from one that must be
                sold at a discount. Record the actual difference. Avoid
                deducting the same return allowance from both the kept-order
                margin and the failed-order bucket.
              </p>
            </section>
            <section id="part-4">
              <h2>Test one operational change</h2>
              <p>
                In this example the average profit per dispatch is ₹127.20. If
                you spend ₹4 on every dispatch to improve address quality, the
                batch must recover more than ₹400 to benefit. Track the next
                comparable batch and check whether the additional kept orders
                and avoided losses covered that cost.
              </p>
            </section>
            <a className="try" href="returns-rto.html">
              Estimate return costs →
            </a>
          </article>
          <div>
            <div className="stat art1">
              <span>₹12,720</span>
              <small>expected profit on 100 shipments</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Separate two kinds of failed sales</a>
              <a href="#part-1">Count kept orders first</a>
              <a href="#part-3">Price the loss on each outcome</a>
              <a href="#part-4">Test one operational change</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
          <div className="articles">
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
          </div>
        </section>
      </main>
    </>
  );
}
