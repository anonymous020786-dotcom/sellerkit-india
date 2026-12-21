export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / Terms and Conditions"}
        </div>
        <div className="edHero">
          <div className="eyebrow">
            {"Last updated · "}
            <time datetime="2026-12-21">21 December 2026</time>
          </div>
          <h1>Terms and Conditions</h1>
          <p>
            Review the conditions for using SellerKit India calculators,
            generators, document tools, inventory records and educational
            articles.
          </p>
        </div>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Using SellerKit India</h2>
              <p>
                {"These terms cover the tools and articles offered by "}
                <strong>SellerKit India</strong>
                {
                  " under the SellerKit India name. By using the service, you agree to these terms. If you act for a business, you must have authority to use the service and its data on that business’s behalf."
                }
              </p>
            </section>
            <section id="part-1">
              <h2>Your records and inputs</h2>
              <p>
                You are responsible for the accuracy of your inputs and your
                permission to use the information you enter. Keep appropriate
                copies of invoices, order details and inventory records. Browser
                storage can be lost when settings change, a profile is removed
                or a device fails.
              </p>
              <p>
                You retain your rights in your own data. You may use the
                resulting calculations, reports and documents for your business,
                subject to applicable law and third-party rights.
              </p>
            </section>
            <section id="part-2">
              <h2>Responsible use</h2>
              <p>
                Do not use the service to falsify invoices, impersonate another
                business, misrepresent generated identifiers as official
                assignments, interfere with the website or process personal data
                without authority. Use synthetic examples only where test data
                is appropriate.
              </p>
            </section>
            <section id="part-3">
              <h2>Checks before commercial use</h2>
              <p>
                Review outputs against current contracts, marketplace policies,
                tax requirements and courier instructions before acting. You
                remain responsible for filing, registration, payment, shipping
                and customer communication. SellerKit does not perform those
                actions on your behalf.
              </p>
            </section>
            <section id="part-4">
              <h2>Content and third parties</h2>
              <p>
                Site branding, editorial content and software remain subject to
                the rights of their respective owners and relevant licences.
                These terms do not grant permission to present this site as your
                own. External platforms and linked websites set their own terms.
              </p>
            </section>
            <section id="part-5">
              <h2>Availability and responsibility</h2>
              <p>
                Features, rates and examples may change. We do not guarantee
                uninterrupted access or a specific financial result. To the
                extent the law permits, the operator excludes liability for
                indirect losses caused by reliance on estimates or unavailable
                browser data. Nothing here limits rights or remedies that
                applicable law does not allow us to exclude.
              </p>
            </section>
            <section id="part-6">
              <h2>Changes and questions</h2>
              <p>
                {
                  "Revised terms will appear on this page. Review the terms when using a new feature. For questions about a provision, "
                }
                <a href="contact-us.html">contact the operator</a>
                {" and identify the relevant section."}
              </p>
            </section>
          </article>
          <aside className="side">
            <b>On this page</b>
            <a href="#part-0">Using SellerKit India</a>
            <a href="#part-1">Your records and inputs</a>
            <a href="#part-2">Responsible use</a>
            <a href="#part-3">Checks before commercial use</a>
            <a href="#part-4">Content and third parties</a>
            <a href="#part-5">Availability and responsibility</a>
            <a href="#part-6">Changes and questions</a>
          </aside>
        </div>
      </main>
    </>
  );
}
