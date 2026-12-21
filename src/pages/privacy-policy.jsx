export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / Privacy Policy"}
        </div>
        <div className="edHero">
          <div className="eyebrow">
            {"Last updated · "}
            <time datetime="2026-12-21">21 December 2026</time>
          </div>
          <h1>Privacy Policy</h1>
          <p>
            Learn what SellerKit India stores in your browser, when data leaves
            your device, how contact emails work and how to remove saved
            records.
          </p>
        </div>
        <div className="columns">
          <article className="prose">
            <section id="part-0">
              <h2>Scope and operator</h2>
              <p>
                {
                  "This policy describes the browser tools, seller guides and contact page provided by "
                }
                <strong>SellerKit India</strong>
                {
                  " under the SellerKit India name. It explains what happens when you use this version of the site."
                }
              </p>
            </section>
            <section id="part-1">
              <h2>Calculations, documents and imports</h2>
              <p>
                The calculators, generators and document tools process entries
                in the browser. The current app reads imported workbooks locally
                and creates downloads on your device. It does not upload invoice
                contents, order rows or generated passwords to a SellerKit
                account.
              </p>
              <p>
                Document drafts generally last until you leave or refresh the
                page. Sending results to the barcode maker stores a copy in
                session storage for that tab. Downloads, print queues and
                clipboard copies can remain outside the site.
              </p>
            </section>
            <section id="part-2">
              <h2>Saved data and retention</h2>
              <p>
                Saving a calculation places its inputs and result label in local
                storage. The site retains up to 50 saved calculations. Inventory
                and order records, including tracking references, also use local
                storage on this browser profile. They can remain across visits
                until you change them, clear site data or the browser removes
                them.
              </p>
              <p>
                People using the same browser profile may see those records.
                Avoid shared profiles for confidential work. Only enter data you
                are authorised to process.
              </p>
            </section>
            <section id="part-3">
              <h2>Network requests and cookies</h2>
              <p>
                When you visit a hosted page, your device requests files from
                the hosting provider. The host may log your IP address, request
                time, browser information and requested path for delivery,
                security and diagnostics. Its configuration determines
                retention. This version includes no advertising pixels,
                analytics scripts or application-set tracking cookies.
              </p>
              <p>
                {"Choosing Get my IP sends a request to "}
                <a href="https://www.ipify.org/" rel="noreferrer">
                  ipify
                </a>
                , which receives your network address. Other external links take
                you to services with their own privacy practices.
              </p>
            </section>
            <section id="part-4">
              <h2>Messages you choose to send</h2>
              <p>
                {
                  "When you press Send message, your browser sends your reply address, any name you provide, topic, page reference and message to "
                }
                <a href="https://formsubmit.co/privacy.pdf" rel="noreferrer">
                  FormSubmit
                </a>
                {
                  " for processing and forwarding to contact@zestcommerce.in. FormSubmit also receives request information such as your IP address. Its "
                }
                <a href="https://formsubmit.co/documentation" rel="noreferrer">
                  documentation
                </a>
                {
                  " states that submissions are retained for 30 days. The receiving mailbox and email providers process the delivered email separately. Copy message only copies a draft to your device. We use correspondence to respond, investigate reported issues and handle requests. We retain it as needed for those purposes and applicable obligations."
                }
              </p>
            </section>
            <section id="part-5">
              <h2>Access, correction and deletion</h2>
              <p>
                Use Saved to remove a calculation and Edit to correct inventory
                or orders. Export your records first if you need them. To erase
                browser-held data, clear this site’s storage in your browser and
                close the relevant tabs. Delete downloaded files separately.
                Clearing site data can permanently remove your only copy.
              </p>
              <p>
                {
                  "For questions or requests concerning information shared with the operator, use "
                }
                <a href="contact-us.html">Contact Us</a>
                {
                  " and select Privacy request. Identify the relevant correspondence without sending passwords, identity documents or customer lists. The operator cannot retrieve records that exist only in your browser."
                }
              </p>
            </section>
          </article>
          <aside className="side">
            <b>On this page</b>
            <a href="#part-0">Scope and operator</a>
            <a href="#part-1">Calculations, documents and imports</a>
            <a href="#part-2">Saved data and retention</a>
            <a href="#part-3">Network requests and cookies</a>
            <a href="#part-4">Messages you choose to send</a>
            <a href="#part-5">Access, correction and deletion</a>
          </aside>
        </div>
      </main>
    </>
  );
}
