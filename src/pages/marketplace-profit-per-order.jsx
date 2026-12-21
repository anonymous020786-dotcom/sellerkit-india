export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / "}
          <a href="blog.html">Blog</a>
          {" / Pricing"}
        </div>
        <div className="edHero">
          <div className="eyebrow">Pricing</div>
          <h1>How to calculate profit per order on Indian marketplaces</h1>
          <p>
            Compare Amazon India, Flipkart and Meesho costs using one worked
            order. Separate GST, fees, freight and product cost before setting a
            selling price.
          </p>
        </div>
        <p className="byline">
          {"SellerKit India · "}
          <time datetime="2026-12-21">21 December 2026</time>
        </p>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Start with one delivered order</h2>
              <p>
                A higher settlement does not always mean a better margin. One
                platform might deduct delivery before it pays you. On another,
                you might pay a courier yourself. Start with a delivered order
                for the same SKU, pack size and delivery zone. Take the customer
                price from the order and the charge details from the statement.
              </p>
              <p>
                Use the gross selling price as your starting point. If you start
                with the settlement instead, mark every charge already deducted
                before subtracting anything else. Otherwise a ₹70 shipping fee
                can become a ₹140 deduction in your spreadsheet.
              </p>
            </section>
            <section id="part-1">
              <h2>Work through the numbers</h2>
              <p>
                Suppose a product sells for ₹944 including an illustrative 18%
                GST. Dividing by 1.18 gives ₹800 before tax. The following
                amounts are examples for one unit, with all unrecovered costs
                included once.
              </p>
            </section>
            <div className="compareTable">
              <table>
                <thead>
                  <tr>
                    <th>Order component</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Sales before GST</td>
                    <td>₹800</td>
                  </tr>
                  <tr>
                    <td>Product and packaging</td>
                    <td>−₹490</td>
                  </tr>
                  <tr>
                    <td>Platform charges</td>
                    <td>−₹76</td>
                  </tr>
                  <tr>
                    <td>Shipping</td>
                    <td>−₹70</td>
                  </tr>
                  <tr>
                    <td>Advertising allocation</td>
                    <td>−₹20</td>
                  </tr>
                  <tr>
                    <td>Profit per unit</td>
                    <td>₹144</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <section id="part-3">
              <h2>Choose a consistent denominator</h2>
              <p>
                Profit divided by the ₹944 customer price gives a 15.25% margin.
                Using ₹800 before tax gives 18%. Both numbers describe this
                order, but mixing them across marketplaces produces a misleading
                comparison. SellerKit’s marketplace tools use the full selling
                price for the margin shown.
              </p>
            </section>
            <section id="part-4">
              <h2>Run the comparison twice</h2>
              <p>
                First compare the same price and parcel on every channel. Then
                test a realistic change, such as a national delivery or a sale
                price just below a fee threshold. Look at the charge that
                changed most. That tells you whether to reconsider the price,
                the packaging or the delivery assumption.
              </p>
              <p>
                {"Check the "}
                <a href="https://sell.amazon.in/fees-and-pricing">
                  Amazon India fee schedule
                </a>
                {" and "}
                <a href="https://seller.flipkart.com/fees-and-commission">
                  Flipkart fee information
                </a>
                . For Meesho, enter the freight you actually bear from the
                supplier panel. Reconcile your next settlement before applying
                the result across the catalogue.
              </p>
            </section>
            <a className="try" href="compare-marketplaces.html">
              Compare marketplaces →
            </a>
          </article>
          <div>
            <div className="stat art0">
              <span>₹144</span>
              <small>profit on a ₹944 sale</small>
            </div>
            <aside className="side">
              <b>On this page</b>
              <a href="#part-0">Start with one delivered order</a>
              <a href="#part-1">Work through the numbers</a>
              <a href="#part-3">Choose a consistent denominator</a>
              <a href="#part-4">Run the comparison twice</a>
            </aside>
          </div>
        </div>
        <section className="highlights">
          <h2>More seller guides</h2>
          <div className="articles">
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
          </div>
        </section>
      </main>
    </>
  );
}
