import { useSearch } from "../useSearch.js";
export default function Page() {
  const search = useSearch(true);
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / Ecommerce Blog for Indian Sellers"}
        </div>
        <div className="edHero">
          <div className="eyebrow">SellerKit India</div>
          <h1>The seller blog</h1>
          <p>
            Practical guides to marketplace fees, GST, order returns, shipping,
            barcodes and inventory for Indian ecommerce sellers. Each guide
            includes a worked example.
          </p>
        </div>
        <div className="blogFilters">
          <input
            type="search"
            id="blogQuery"
            onChange={search.change}
            aria-label="Search articles"
            placeholder="Search articles"
          />
          <select
            id="topicFilter"
            onChange={search.topic}
            aria-label="Filter articles by topic"
          >
            <option value="">All topics</option>
            <option>Pricing</option>
            <option>Returns</option>
            <option>GST</option>
            <option>Shipping</option>
            <option>Inventory</option>
          </select>
          <span aria-live="polite" id="articlesFound">
            6 articles
          </span>
        </div>
        <section className="articles">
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
              <h3>How to calculate profit per order on Indian marketplaces</h3>
              <p>
                Compare Amazon India, Flipkart and Meesho costs using one worked
                order. Separate GST, fees, freight and product cost before
                setting a selling price.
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
                Learn how to extract GST from an inclusive selling price, check
                invoice line totals and avoid counting the tax twice in a seller
                profit report.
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
                set low-stock alerts. See how open orders affect available stock
                and when to restock.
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
        </section>
      </main>
    </>
  );
}
