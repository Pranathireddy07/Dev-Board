import { useState } from "react";

const quotes = [
  { text: "Code is like humor. When you have to explain it, it's bad.", author: "Cory House" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Any fool can write code that a computer can understand.", author: "Martin Fowler" },
  { text: "Simplicity is the soul of efficiency.", author: "Austin Freeman" },
  { text: "Make it work, make it right, make it fast.", author: "Kent Beck" },
  { text: "The best error message is the one that never shows up.", author: "Thomas Fuchs" },
];

export default function QuoteBox() {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  const next = () => {
    setFade(false);
    setTimeout(() => {
      setIdx((idx + 1) % quotes.length);
      setFade(true);
    }, 200);
  };

  return (
    <div className="glass p-4 h-100 d-flex flex-column">
      <div className="section-title">💬 Dev Wisdom</div>
      <div className="flex-grow-1 d-flex flex-column justify-content-center">
        <div
          className="quote-text"
          style={{ transition: "opacity 0.2s", opacity: fade ? 1 : 0 }}
        >
          {quotes[idx].text}
        </div>
        <div className="quote-author mt-2">— {quotes[idx].author}</div>
      </div>
      <div className="d-flex justify-content-between align-items-center mt-3">
        <span style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
          {idx + 1} / {quotes.length}
        </span>
        <button className="btn-glow" onClick={next}>Next →</button>
      </div>
    </div>
  );
}