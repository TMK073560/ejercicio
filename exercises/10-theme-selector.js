window.Exercises = window.Exercises || {};

window.Exercises.ThemeSelector = function ThemeSelector() {
  const h = React.createElement;
  const themes = {
    claro: { label: "Claro", icon: "\u2600\ufe0f", bg: "#f4f6fb", text: "#0e1320", card: "#ffffff", accent: "#4f8ef7" },
    oscuro: { label: "Oscuro", icon: "\ud83c\udf19", bg: "#0a0e1a", text: "#e7ecfb", card: "#141b34", accent: "#8b7cf6" },
    colorido: { label: "Colorido", icon: "\ud83c\udfa8", bg: "#2b0f3a", text: "#fff4f9", card: "#4a1a63", accent: "#f0578a" },
  };

  const [themeKey, setThemeKey] = React.useState("oscuro");
  const theme = themes[themeKey];

  return h("div", { className: "stack" },
    h("div", {
      className: "card",
      style: { textAlign: "center", padding: "26px 20px", background: theme.bg, color: theme.text, border: "1px solid " + theme.accent, transition: "background 0.25s ease, color 0.25s ease" },
    },
      h("div", { className: "hint-text", style: { color: theme.text, opacity: 0.6, marginBottom: 6 } }, "Tema actual"),
      h("div", { style: { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20 } }, theme.icon + " " + theme.label),
      h("div", {
        className: "card",
        style: { marginTop: 18, background: theme.card, color: theme.text, border: "1px solid " + theme.accent, textAlign: "left" },
      },
        h("div", { style: { fontWeight: 600, marginBottom: 4 } }, "Vista previa"),
        h("div", { style: { fontSize: 13, opacity: 0.8 } }, "As\u00ed se ven las tarjetas y el texto con el tema seleccionado."),
        h("button", { className: "btn", style: { marginTop: 12, background: theme.accent, color: theme.bg } }, "Bot\u00f3n de ejemplo")
      )
    ),
    h("div", { className: "row", style: { justifyContent: "center", gap: 10 } },
      Object.keys(themes).map((key) => {
        const t = themes[key];
        return h("button", {
          key: key,
          onClick: () => setThemeKey(key),
          className: "btn-ghost",
          style: {
            borderRadius: 10,
            padding: "12px 18px",
            textAlign: "center",
            border: "1px solid " + (key === themeKey ? t.accent : "var(--border)"),
            background: key === themeKey ? "var(--panel-2)" : "transparent",
            color: "var(--text)",
            minWidth: 84,
          },
        },
          h("div", { style: { fontSize: 18 } }, t.icon),
          h("div", { style: { fontSize: 12, marginTop: 4 } }, t.label)
        );
      })
    )
  );
};
