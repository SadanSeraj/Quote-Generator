# 💬 Quote Generator

A clean, responsive **random quote generator** built with plain **HTML, CSS and JavaScript**. Get a fresh quote with one tap, go back to earlier ones, then copy or share your favourite.

🔗 **Live demo:** [generaterandomquote.netlify.app](https://generaterandomquote.netlify.app/)

---

## ✨ Features

- **Fresh quotes on demand:** fetched from the [DummyJSON Quotes API](https://dummyjson.com/docs/quotes).
- **Works even when the API doesn't:** if the network is down or the request times out, the app shows a saved quote and tells you.
- **Back button:** step through the quotes you've already seen.
- **Copy:** copy a quote to the clipboard in one tap.
- **Keyboard shortcuts:** `Space`, `Enter`, `N` or `→` for a new quote, `←` to go back.
- **Smooth feedback:** a loading state, a soft fade-in animation, and a short message after copying.
- **Fully responsive:** from small phones to tablets, laptops and large monitors. In landscape the layout switches to two columns so everything fits without scrolling, and it respects notches and safe areas.
- **Light and dark themes:** follows your device setting automatically.
- **Accessible:** real buttons, visible focus outlines, screen-reader announcements, and reduced-motion support.
- **Safe by design:** quotes are inserted as plain text, never as HTML.

---

## 🕹️ How to Use

1. Tap **Generate new quote** (or press `Space`).
2. Tap **← Back** to revisit a previous quote.
3. Tap **Copy** to copy it and share it anywhere you like.

---

## 🛠️ Technologies Used

- **HTML5:** semantic structure.
- **CSS3:** CSS variables for themes, Grid and Flexbox, animations, `prefers-color-scheme` and `prefers-reduced-motion`.
- **JavaScript (ES6+):** `async`/`await`, `fetch` with a timeout (`AbortController`), the Clipboard API.
- **API:** [DummyJSON](https://dummyjson.com/docs/quotes) (`/quotes/random`).

No frameworks, libraries or build tools are needed.

---

## 📁 Project Structure

```
quote-generator/
├── index.html   # page structure
├── style.css    # styling, themes and responsive layout
├── app.js       # quote fetching, history, copy and keyboard controls
└── README.md
```

---

## 🚀 Run Locally

```bash
git clone https://github.com/SadanSeraj/<your-repo-name>.git
cd <your-repo-name>
# open index.html in your browser
```

---

## 👤 Author

**Sadan Seraj**
[GitHub](https://github.com/SadanSeraj) · [LinkedIn](https://www.linkedin.com/in/sadanseraj) · [Portfolio](https://sadanseraj.netlify.app)

If you like it, consider giving the repository a ⭐
