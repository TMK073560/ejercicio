window.Exercises = window.Exercises || {};

window.Exercises.QuoteGenerator = function QuoteGenerator() {
  const h = React.createElement;
  const [quotes, setQuotes] = React.useState([
    "El c\u00f3digo de hoy es el \u00e9xito de ma\u00f1ana.",
    "Cada bug es una oportunidad de aprender algo nuevo.",
    "La simplicidad es la m\u00e1xima sofisticaci\u00f3n.",
    "Primero hazlo funcionar, luego hazlo bien.",
  ]);
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [newQuote, setNewQuote] = React.useState("");

  function getNewQuote() {
    if (quotes.length <= 1) return;
    let next = currentIndex;
    while (next === currentIndex) {
      next = Math.floor(Math.random() * quotes.length);
    }
    setCurrentIndex(next);
  }

  function addQuote() {
    const text = newQuote.trim();
    if (!text) return;
    setQuotes((prev) => [...prev, text]);
    setNewQuote("");
  }

  return h("div", { className: "stack" },
    h("div", { className: "card", style: { textAlign: "center", padding: "30px 24px" } },
      h("div", { style: { color: "var(--green)", fontSize: 22, marginBottom: 8 } }, "\u275d"),
      h("div", { style: { fontFamily: "var(--font-display)", fontSize: 19, fontWeight: 600, lineHeight: 1.4 } }, quotes[currentIndex])
    ),
    h("button", { className: "btn", onClick: getNewQuote, style: { alignSelf: "center", background: "var(--green)" } }, "\u21bb Otra frase"),
    h("div", { className: "card" },
      h("div", { className: "field" },
        h("label", { htmlFor: "new-quote" }, "Agregar una nueva frase"),
        h("input", {
          id: "new-quote",
          placeholder: "Escribe una frase inspiradora...",
          value: newQuote,
          onChange: (e) => setNewQuote(e.target.value),
        })
      ),
      h("button", { className: "btn btn-ghost", onClick: addQuote }, "Agregar a la lista")
    ),
    h("div", { className: "hint-text" }, "Hay " + quotes.length + " frases en la lista.")
  );
};
