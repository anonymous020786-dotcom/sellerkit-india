import { useEffect, useState } from "react";
const norm = (x) =>
  x
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
export function useSearch(blog) {
  const [query, setQuery] = useState(""),
    [topic, setTopic] = useState("");
  useEffect(() => {
    const focus = () => {
      if (location.hash === "#search")
        document.querySelector("#search")?.focus();
    };
    focus();
    const active = document.querySelector(".active");
    if (active)
      active.parentElement.scrollLeft =
        active.offsetLeft - active.parentElement.offsetLeft;
    window.addEventListener("hashchange", focus);
    return () => window.removeEventListener("hashchange", focus);
  }, []);
  useEffect(() => {
    const terms = norm(query).split(" ");
    let count = 0;
    for (const el of document.querySelectorAll(blog ? ".postCard" : ".tile")) {
      const hay = norm(
        [...el.querySelectorAll(blog ? "b,h3,p,span,small" : "h3,p")]
          .map((e) => e.textContent)
          .join(" ") +
          " " +
          (el.dataset.find || ""),
      );
      const words = hay.split(" ");
      el.hidden =
        !!(topic && el.dataset.topic !== topic) ||
        !terms.every((q) =>
          blog
            ? words.some((w) => w.startsWith(q))
            : hay.includes(q) ||
              words.some((w, i) => w + (words[i + 1] || "") === q),
        );
      if (!el.hidden) count++;
    }
    if (blog) {
      document.querySelector("#articlesFound").textContent = count
        ? count + (count === 1 ? " article" : " articles")
        : "No matches. Try another topic.";
      return;
    }
    for (const group of document.querySelectorAll(".group")) {
      const n = group.querySelectorAll(".tile:not([hidden])").length;
      group.hidden = !n;
      const span = group.querySelector("h2 span");
      if (span) span.textContent = n;
    }
    document.querySelector("#count").textContent =
      count + (count === 1 ? " tool" : " tools");
    document.querySelector(".empty").hidden = count > 0;
  }, [query, topic, blog]);
  return {
    change: (e) => setQuery(e.target.value),
    topic: (e) => setTopic(e.target.value),
    submit: (e) => {
      e.preventDefault();
      document.querySelector("#everything").scrollIntoView();
    },
  };
}
