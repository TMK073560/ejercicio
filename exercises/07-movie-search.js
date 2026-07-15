window.Exercises = window.Exercises || {};

window.Exercises.MovieSearch = function MovieSearch() {
  const h = React.createElement;
  const allMovies = [
    { id: 1, title: "Interestelar", icon: "\ud83c\udfac" },
    { id: 2, title: "Inception", icon: "\ud83c\udfa5" },
    { id: 3, title: "Matrix", icon: "\ud83c\udf9e\ufe0f" },
    { id: 4, title: "Gladiador", icon: "\ud83c\udfac" },
    { id: 5, title: "El Padrino", icon: "\ud83c\udfa5" },
    { id: 6, title: "Titanic", icon: "\ud83c\udf9e\ufe0f" },
  ];

  const [query, setQuery] = React.useState("");

  const filtered = allMovies.filter((m) => m.title.toLowerCase().indexOf(query.toLowerCase()) !== -1);

  return h("div", { className: "stack" },
    h("div", { className: "field", style: { marginBottom: 0 } },
      h("div", { className: "row", style: { background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 8, padding: "0 12px" } },
        h("span", { style: { color: "var(--text-faint)" } }, "\ud83d\udd0d"),
        h("input", {
          style: { flex: 1, background: "transparent", border: "none", color: "var(--text)", padding: "10px 0", fontSize: 14, outline: "none" },
          placeholder: "Buscar pel\u00edcula...",
          value: query,
          onChange: (e) => setQuery(e.target.value),
        })
      )
    ),
    filtered.length === 0
      ? h("div", { className: "empty-state" }, "No hay resultados para \"" + query + "\".")
      : h("div", { className: "stack", style: { gap: 8 } },
          filtered.map((movie) => h("div", { key: movie.id, className: "list-item" },
            h("span", null, movie.icon),
            h("span", { style: { fontSize: 14 } }, movie.title)
          ))
        )
  );
};
