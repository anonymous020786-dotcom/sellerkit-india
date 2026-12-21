export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / About SellerKit India"}
        </div>
        <div className="edHero">
          <div className="eyebrow">SellerKit India</div>
          <h1>About Us</h1>
          <p>
            SellerKit India helps online sellers estimate costs, prepare
            documents and track stock with browser-based tools built around
            Indian marketplaces.
          </p>
        </div>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Why SellerKit exists</h2>
              <p>
                An order can look profitable until you include the shipping
                slab, packaging, tax and cost of a return. SellerKit India
                brings those decisions together, from choosing a price to
                checking what a delivered order earned.
              </p>
              <p>
                The tools are designed for people who sell through Amazon India,
                Flipkart, Meesho or their own shop. You can start with a single
                product and use the same site as your catalogue grows.
              </p>
            </section>
            <section id="part-1">
              <h2>A day in the shop</h2>
              <p>
                {"Before you list, use the "}
                <a href="compare-marketplaces.html">marketplace comparison</a>
                {
                  " to check one product across channels. When a sale comes in, prepare a "
                }
                <a href="gst-invoice.html">GST invoice</a>
                {" or a "}
                <a href="shipping-label.html">shipping label</a>
                {". At the end of the day, review "}
                <a href="daily-reports.html">delivered sales and costs</a>.
              </p>
              <p>
                {"The "}
                <a href="generators.html">generator collection</a>
                {
                  " also helps you test imports and labels without using a real customer’s details. Keep test identifiers separate from live listings."
                }
              </p>
            </section>
            <section id="part-2">
              <h2>How we approach estimates</h2>
              <p>
                Our guides show the arithmetic behind common decisions. Examples
                use stated assumptions, and the calculators let you change the
                inputs. If your seller agreement differs from a sample, use your
                own statement or quote.
              </p>
              <p>
                SellerKit India is an independent toolkit. It does not represent
                a marketplace, courier or government department.
              </p>
            </section>
            <section id="part-3">
              <h2>Where your work lives</h2>
              <p>
                {
                  "The tools run in your browser without a SellerKit account. Store records and saved calculations depend on browser storage. Export a backup before switching devices. See the "
                }
                <a href="privacy-policy.html">Privacy Policy</a>
                {" for details."}
              </p>
            </section>
            <section id="part-4">
              <h2>Help improve a tool</h2>
              <p>
                {"If a fee has changed or an example is unclear, "}
                <a href="contact-us.html">send a correction</a>
                {
                  " with the page name and a public source or a fictional example. Please leave customer and account information out."
                }
              </p>
            </section>
          </article>
          <aside className="side">
            <b>On this page</b>
            <a href="#part-0">Why SellerKit exists</a>
            <a href="#part-1">A day in the shop</a>
            <a href="#part-2">How we approach estimates</a>
            <a href="#part-3">Where your work lives</a>
            <a href="#part-4">Help improve a tool</a>
          </aside>
        </div>
      </main>
    </>
  );
}
