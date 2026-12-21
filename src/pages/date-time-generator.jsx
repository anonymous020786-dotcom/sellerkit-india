export default function Page() {
  return (
    <>
      <main id="site">
        <div className="wrap">
          <div className="crumbs">
            <a href="index.html">Home</a>
            {" / "}
            <a href="dates.html">{"Date & time"}</a>
            {" / "}
            <span>Date and Time Generator</span>
          </div>
          <h1 className="pageTitle">Date and Time Generator</h1>
          <p className="pageLead">
            Generate timestamps with 12-hour or 24-hour time.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Check timestamps in order exports</h2>
              <p>
                A timestamp combines a date format with a clock convention. A
                mix of morning, afternoon and evening samples helps reveal lost
                AM or PM indicators and truncated seconds in order-history
                screens.
              </p>
              <h2 id="steps">How to use the Date and Time Generator</h2>
              <ol>
                <li id="step-1">
                  Choose the date format and whether the date should be past or
                  future.
                </li>
                <li id="step-2">
                  Choose a 12-hour or 24-hour clock and include seconds if
                  required.
                </li>
                <li id="step-3">
                  Generate a batch and verify that your destination preserves
                  both parts.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                31/01/2026 18:05:09 and 31/01/2026 06:05:09 PM show the same
                sample clock reading. Hiding seconds removes the final 09.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Does the output include a time zone?</summary>
                <p>
                  The generated timestamp has no offset. Define the intended
                  zone separately when testing an import.
                </p>
              </details>
              <details id="question-2">
                <summary>Will a batch be in chronological order?</summary>
                <p>
                  The dates and times are sampled independently. Sort the
                  imported values if sequence matters.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="date-generator.html"
                data-find="Date & time "
              >
                <div className="ctop">
                  <span className="badgeIcon b6">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 5h18v16H3zM7 3v4M17 3v4M3 11h18" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Random Date Generator</h3>
                <p>Sample past or future dates in eleven formats.</p>
              </a>
              <a
                className="tile"
                href="time-generator.html"
                data-find="Date & time "
              >
                <div className="ctop">
                  <span className="badgeIcon b6">
                    <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M12 6v6l4 3" />
                    </svg>
                  </span>
                  <svg className="ic" aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M5 19 19 5M7 5h12v12" />
                  </svg>
                </div>
                <h3>Random Time Generator</h3>
                <p>Sample clock times within a daily window.</p>
              </a>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
