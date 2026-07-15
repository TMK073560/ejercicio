window.Exercises = window.Exercises || {};

window.Exercises.Counter = function Counter() {
  const h = React.createElement;
  const [count, setCount] = React.useState(0);
  const [color, setColor] = React.useState("#34d9e8");
  const [error, setError] = React.useState("");

  const colors = ["#34d9e8", "#f0578a", "#33c481", "#8b7cf6", "#f5b942"];

  function increment() {
    setError("");
    setCount((c) => c + 1);
  }

  function decrement() {
    if (count === 0) {
      setError("El contador no puede bajar de 0.");
      return;
    }
    setError("");
    setCount((c) => c - 1);
  }

  function reset() {
    setError("");
    setCount(0);
  }

  return h("div", { className: "stack" },
    h("div", { className: "row", style: { gap: 8, marginBottom: 4 } },
      colors.map((c) => h("button", {
        key: c,
        onClick: () => setColor(c),
        "aria-label": "Elegir color " + c,
        style: {
          width: 22,
          height: 22,
          borderRadius: "50%",
          background: c,
          border: c === color ? "2px solid white" : "2px solid transparent",
          cursor: "pointer",
        },
      }))
    ),
    h("div", { className: "card", style: { textAlign: "center", padding: "36px 20px" } },
      h("div", {
        style: {
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          fontSize: 56,
          color: color,
          lineHeight: 1,
        },
      }, count)
    ),
    error && h("div", { className: "error-text" }, error),
    h("div", { className: "row", style: { justifyContent: "center", gap: 10 } },
      h("button", { className: "icon-btn", onClick: decrement, "aria-label": "Restar" }, "\u2212"),
      h("button", {
        className: "icon-btn",
        onClick: increment,
        "aria-label": "Sumar",
        style: { background: color, color: "#0a0e1a", borderColor: color },
      }, "+")
    ),
    h("button", { className: "btn btn-ghost", onClick: reset, style: { alignSelf: "center" } }, "Reiniciar")
  );
};
