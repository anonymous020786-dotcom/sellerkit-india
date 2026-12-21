import Contact from "../Contact.jsx";
export default function Page() {
  return (
    <>
      <main className="wrap editorial">
        <div className="crumbs">
          <a href="index.html">Home</a>
          {" / Contact Us"}
        </div>
        <div className="edHero">
          <div className="eyebrow">SellerKit India</div>
          <h1>Contact Us</h1>
          <p>
            Ask a question, report a calculator issue, suggest a new tool or
            send a privacy request to SellerKit India.
          </p>
        </div>
        <div className="columns contactGrid">
          <Contact />
          <aside className="side">
            <b>Email directly</b>
            <a href="mailto:contact@zestcommerce.in">contact@zestcommerce.in</a>
            <h3>Reporting a calculation?</h3>
            <p>
              Include the tool name, sample inputs and the result you expected.
              A public fee schedule link can help explain a difference.
            </p>
            <h3>Missing store records?</h3>
            <p>
              Check the browser and profile used to create them. Support cannot
              retrieve local records. Keep an Excel backup.
            </p>
            <a href="privacy-policy.html">How your data is handled →</a>
          </aside>
        </div>
      </main>
    </>
  );
}
