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
            <span>Random Date Generator</span>
          </div>
          <h1 className="pageTitle">Random Date Generator</h1>
          <p className="pageLead">
            Sample past or future dates in eleven formats.
          </p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Create realistic dates for test orders</h2>
              <p>
                Random dates can reveal whether an import treats the day and
                month in the intended order. The generator samples calendar
                dates before or after the current date in India and supports
                numeric and written formats.
              </p>
              <h2 id="steps">How to use the Random Date Generator</h2>
              <ol>
                <li id="step-1">
                  Choose a date format and select past, future or either.
                </li>
                <li id="step-2">Set the number of dates for your test.</li>
                <li id="step-3">
                  Copy the batch into a test sheet and check a date with a day
                  greater than twelve.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                31/01/2026 and 2026-01-31 represent the same day. The second
                form also sorts chronologically as plain text.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can I select a specific start and end date?</summary>
                <p>
                  The period control selects the direction relative to today. It
                  does not accept a custom date interval.
                </p>
              </details>
              <details id="question-2">
                <summary>Are repeated dates possible?</summary>
                <p>
                  Yes. Each draw is independent and the results are not sorted.
                </p>
              </details>
            </section>
          </article>
          <section className="related">
            <h2>Related tools</h2>
            <div className="toolGrid">
              <a
                className="tile"
                href="date-time-generator.html"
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
                <h3>Date and Time Generator</h3>
                <p>Generate timestamps with 12-hour or 24-hour time.</p>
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
