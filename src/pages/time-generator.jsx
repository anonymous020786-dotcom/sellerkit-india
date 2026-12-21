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
            <span>Random Time Generator</span>
          </div>
          <h1 className="pageTitle">Random Time Generator</h1>
          <p className="pageLead">Sample clock times within a daily window.</p>
          <section id="workspace">
            <noscript>
              Enable JavaScript to run this tool in your browser.
            </noscript>
          </section>
          <article className="learn">
            <div className="lesson">
              <h2>Test pickup and delivery time windows</h2>
              <p>
                Choose the first and last minute of a daily window to create
                sample time values. The generator is useful for checking time
                pickers and display formats without attaching a calendar date to
                each entry.
              </p>
              <h2 id="steps">How to use the Random Time Generator</h2>
              <ol>
                <li id="step-1">
                  Enter a start time and an end time within the same day.
                </li>
                <li id="step-2">
                  Choose the clock format and whether to show seconds.
                </li>
                <li id="step-3">
                  Generate values and check that the hours match the intended
                  window.
                </li>
              </ol>
            </div>
            <aside>
              <h3>Example</h3>
              <p>
                A window of 14:00 to 16:30 can produce 14:45 in a 24-hour
                display or 02:45 PM in a 12-hour display.
              </p>
            </aside>
            <section className="answers">
              <h2>Frequently asked questions</h2>
              <details id="question-1">
                <summary>Can a window cross midnight?</summary>
                <p>
                  Split it into two batches, one ending at 23:59 and another
                  starting at 00:00.
                </p>
              </details>
              <details id="question-2">
                <summary>What happens if both times are the same?</summary>
                <p>
                  The chosen minute stays fixed. With seconds enabled, the
                  seconds within that minute can vary.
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
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
