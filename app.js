// let url = "https://dummyjson.com/quotes/random";
// let btn = document.getElementById("btn");

// btn.addEventListener("click", async () => {
//     let quote = await getQuote();
//     console.log(quote[0]);
//     console.log(quote[1]);

//     let qt = document.querySelector("#quote");
//     //let ans = quote[0].toUpperCase();
//     qt.innerHTML = '"' + quote[0] + '"';

//     let ath = document.querySelector("#author");
//     ath.innerText = "- " + quote[1];
// });

// async function getQuote() {
//     try {
//         let res = await fetch(url);
//         let data = await res.json();

//         return [data.quote, data.author];
//     } catch (e) {
//         console.log("error - ", e);
//     }
// }

// Newer Version

const API_URL = "https://dummyjson.com/quotes/random";

// Used when the API can't be reached (offline, blocked, server error)
const FALLBACK = [
  { quote: "The unexamined life is not worth living.", author: "Socrates" },
  {
    quote:
      "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
    author: "Will Durant",
  },
  {
    quote: "The only thing we have to fear is fear itself.",
    author: "Franklin D. Roosevelt",
  },
  { quote: "I think, therefore I am.", author: "René Descartes" },
  { quote: "Well done is better than well said.", author: "Benjamin Franklin" },
  {
    quote: "The journey of a thousand miles begins with a single step.",
    author: "Lao Tzu",
  },
  {
    quote: "That which does not kill us makes us stronger.",
    author: "Friedrich Nietzsche",
  },
  {
    quote: "Imagination is more important than knowledge.",
    author: "Albert Einstein",
  },
  {
    quote: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  { quote: "Fall seven times, stand up eight.", author: "Japanese proverb" },
];

const $ = (s) => document.querySelector(s);
const card = $("#card"),
  quoteEl = $("#quote"),
  authorEl = $("#author");
const countEl = $("#count"),
  srcEl = $("#src");
const btn = $("#btn"),
  prevBtn = $("#prev"),
  copyBtn = $("#copy"),
  toastEl = $("#toast");

let serial = 1;
let history = [
  {
    n: 1,
    quote: quoteEl.textContent.trim(),
    author: authorEl.textContent.trim(),
    source: "Starter quote",
  },
];
let pos = 0;
let busy = false;
let toastTimer;

/* ---------- helpers ---------- */
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

const sizeFor = (t) => (t.length < 90 ? "l" : t.length < 180 ? "m" : "s");
const asText = (q) => `“${q.quote}” — ${q.author}`;

function render(q) {
  // textContent (not innerHTML) so text from an API can never inject HTML
  quoteEl.textContent = q.quote;
  quoteEl.dataset.size = sizeFor(q.quote);
  authorEl.textContent = q.author;
  countEl.textContent = "Quote " + q.n;
  srcEl.textContent = q.source;
  prevBtn.disabled = pos === 0;
  card.classList.remove("swap");
  void card.offsetWidth; // restart the animation
  card.classList.add("swap");
}

/* ---------- getting a quote ---------- */
async function fetchQuote() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 6000);
  try {
    const res = await fetch(API_URL, {
      signal: ctrl.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!data.quote) throw new Error("Unexpected response");
    return {
      quote: String(data.quote).trim(),
      author: String(data.author || "Unknown").trim(),
      source: "via DummyJSON",
    };
  } finally {
    clearTimeout(timer);
  }
}

function fallbackQuote() {
  const current = history[pos].quote;
  const options = FALLBACK.filter((q) => q.quote !== current);
  return {
    ...options[Math.floor(Math.random() * options.length)],
    source: "Saved quote",
  };
}

async function next() {
  if (busy) return; // ignore extra taps while a quote is loading
  busy = true;
  card.classList.add("loading");
  btn.disabled = true;
  btn.textContent = "Finding a quote…";

  let q;
  try {
    q = await fetchQuote();
  } catch (err) {
    q = fallbackQuote();
    toast("Couldn’t reach the quote service, showing a saved quote.");
  }

  q.n = ++serial;
  history.push(q);
  if (history.length > 100) history.shift();
  pos = history.length - 1;

  card.classList.remove("loading");
  render(q);
  btn.disabled = false;
  btn.textContent = "Generate new quote";
  busy = false;
}

function back() {
  if (busy || pos === 0) return;
  pos--;
  render(history[pos]);
}

/* ---------- copy ---------- */
async function copy() {
  const text = asText(history[pos]);
  try {
    await navigator.clipboard.writeText(text);
    toast("Copied to clipboard ✓");
  } catch (e) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      toast(
        ok
          ? "Copied to clipboard ✓"
          : "Couldn’t copy. Select the text instead.",
      );
    } catch (e2) {
      toast("Couldn’t copy. Select the text instead.");
    }
  }
}

/* ---------- events ---------- */
btn.addEventListener("click", next);
prevBtn.addEventListener("click", back);
copyBtn.addEventListener("click", copy);

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.target.closest && e.target.closest("button, a")) return; // let focused buttons/links behave normally
  if (
    e.key === " " ||
    e.key === "Enter" ||
    e.key === "ArrowRight" ||
    e.key.toLowerCase() === "n"
  ) {
    e.preventDefault();
    next();
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    back();
  }
});
