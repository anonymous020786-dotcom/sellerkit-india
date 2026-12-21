import { useRef, useEffect, useState } from "react";
export default function Contact() {
  const ref = useRef(null),
    [feedback, setFeedback] = useState({}),
    [busy, setBusy] = useState(false),
    [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const report = (text, kind) => setFeedback({ text, kind }),
    to = "contact@zestcommerce.in",
    byId = (id) => ref.current.querySelector("#" + id);
  function readMessage() {
    const fields = {
      name: byId("sender").value.trim(),
      email: byId("reply").value.trim(),
      topic: byId("topic").value,
      reference: byId("subject").value.trim(),
      message: byId("message").value.trim(),
    };
    if (!fields.message) {
      report("Please enter your message.", "error");
      byId("message").focus();
      return;
    }
    return fields;
  }

  async function submit(event) {
    event.preventDefault();
    const form = ref.current;
    if (busy || !form.reportValidity() || byId("companySite").value) return;
    const fields = readMessage();
    if (!fields) return;
    setBusy(true);
    report("Submitting your message…");
    const controller = new AbortController(),
      timeout = setTimeout(() => controller.abort(), 45000);
    try {
      const res = await fetch("https://formsubmit.co/ajax/" + to, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        credentials: "omit",
        referrerPolicy: "strict-origin-when-cross-origin",
        signal: controller.signal,
        body: JSON.stringify({
          ...fields,
          _subject: "SellerKit India website enquiry",
          _honey: "",
        }),
      });
      const data = await res.json();
      if (
        /activat|confirm your email|verify your email/i.test(data.message || "")
      ) {
        report(
          "The contact mailbox is awaiting activation. Please copy your message and email " +
            to +
            " directly.",
          "error",
        );
        return;
      }
      if (!res.ok || !(data.success === true || data.success === "true"))
        throw new Error();
      form.reset();
      report(
        "Thank you. Your message was accepted for delivery. Replies will go to the email address you entered.",
        "ok",
      );
    } catch {
      report(
        "We could not confirm submission. Your message is still here. Try again later or copy it and email " +
          to +
          ".",
        "error",
      );
    } finally {
      clearTimeout(timeout);
      setBusy(false);
    }
  }
  async function copy() {
    const d = readMessage();
    if (!d) return;
    const text = [
      "To: " + to,
      "Topic: " + d.topic,
      d.reference,
      d.name,
      d.email,
      "",
      d.message,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      report("Message copied. It has not been sent.");
    } catch {
      setFeedback({ text: "Select and copy the text below.", copy: text });
    }
  }
  return (
    <form
      ref={ref}
      onSubmit={submit}
      onInput={() => setFeedback({})}
      className="compose"
      method="post"
    >
      <h2>{"Send a message"}</h2>
      <label>
        {"Your name (optional)"}
        <input
          disabled={busy}
          id="sender"
          autoComplete="name"
          maxLength="80"
          placeholder="Your name"
        />
      </label>
      <label>
        {"Email for replies"}
        <input
          disabled={busy}
          id="reply"
          type="email"
          autoComplete="email"
          maxLength="254"
          required
          placeholder="you@example.com"
        />
      </label>
      <label hidden aria-hidden="true">
        {"Leave blank"}
        <input
          disabled={busy}
          id="companySite"
          tabIndex="-1"
          autoComplete="off"
        />
      </label>
      <label>
        {"Topic"}
        <select disabled={busy} id="topic">
          <option>{"Tool support"}</option>
          <option>{"Report an error"}</option>
          <option>{"Suggest a feature"}</option>
          <option>{"Article correction"}</option>
          <option>{"Privacy request"}</option>
          <option>{"General enquiry"}</option>
        </select>
      </label>
      <label>
        {"Tool or article (optional)"}
        <input
          disabled={busy}
          id="subject"
          maxLength="90"
          placeholder="For example, Shipping Calculator"
        />
      </label>
      <label>
        {"Your message"}
        <textarea
          disabled={busy}
          id="message"
          required
          maxLength="1600"
          rows="6"
          placeholder="Describe what you expected and what happened. Use sample figures."
        />
      </label>
      <p>
        {
          "Leave out passwords, GSTINs, order IDs and customer details. When you send, FormSubmit processes your details and forwards them to contact@zestcommerce.in. "
        }
        <a href="privacy-policy.html">{"Privacy Policy"}</a>
      </p>
      <div>
        <button type="submit" id="sendMessage" disabled={!ready || busy}>
          {busy ? "Sending…" : "Send message"}
        </button>
        <button type="button" id="copyDraft" disabled={busy} onClick={copy}>
          {"Copy message"}
        </button>
      </div>
      <p
        role="status"
        id="draftStatus"
        aria-live="polite"
        data-kind={feedback.kind}
      >
        {feedback.text}
        {feedback.copy && (
          <textarea
            disabled={busy}
            aria-label="Message to copy"
            readOnly
            value={feedback.copy}
            onFocus={(e) => e.target.select()}
          />
        )}
      </p>
      <noscript>
        {
          "Enable JavaScript to submit this form, or email contact@zestcommerce.in."
        }
      </noscript>
    </form>
  );
}
