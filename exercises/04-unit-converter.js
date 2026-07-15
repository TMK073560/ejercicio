window.Exercises = window.Exercises || {};

window.Exercises.UnitConverter = function UnitConverter() {
  const h = React.createElement;
  const [type, setType] = React.useState("km-millas");
  const [value, setValue] = React.useState("10");

  function convert() {
    const num = parseFloat(value);
    if (isNaN(num)) return "\u2014";

    switch (type) {
      case "km-millas":
        return (num * 0.621371).toFixed(2) + " millas";
      case "millas-km":
        return (num / 0.621371).toFixed(2) + " km";
      case "c-f":
        return ((num * 9) / 5 + 32).toFixed(2) + " \u00b0F";
      case "f-c":
        return (((num - 32) * 5) / 9).toFixed(2) + " \u00b0C";
      default:
        return "\u2014";
    }
  }

  const labels = {
    "km-millas": "km \u2192 millas",
    "millas-km": "millas \u2192 km",
    "c-f": "\u00b0C \u2192 \u00b0F",
    "f-c": "\u00b0F \u2192 \u00b0C",
  };

  return h("div", { className: "stack" },
    h("div", { className: "card" },
      h("div", { className: "field" },
        h("label", { htmlFor: "conv-type" }, "Tipo de conversi\u00f3n"),
        h("select", {
          id: "conv-type",
          value: type,
          onChange: (e) => setType(e.target.value),
        }, Object.keys(labels).map((key) => h("option", { key, value: key }, labels[key])))
      ),
      h("div", { className: "field" },
        h("label", { htmlFor: "conv-value" }, "Valor"),
        h("input", {
          id: "conv-value",
          type: "number",
          value: value,
          onChange: (e) => setValue(e.target.value),
        })
      ),
      h("div", { className: "field", style: { marginBottom: 0 } },
        h("label", null, "Resultado"),
        h("div", {
          style: {
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: 28,
            color: "var(--orange)",
          },
        }, convert())
      )
    ),
    h("div", { className: "hint-text" }, "El resultado se actualiza en tiempo real mientras escribes.")
  );
};
