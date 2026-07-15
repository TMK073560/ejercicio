const EXERCISES = [
  { id: 1, file: "01-counter.js", name: "Contador Interactivo", color: "var(--purple)", component: "Counter" },
  { id: 2, file: "02-registration-form.js", name: "Formulario de Registro", color: "var(--blue)", component: "RegistrationForm" },
  { id: 3, file: "03-todo-list.js", name: "Lista de Tareas", color: "var(--green)", component: "TodoList" },
  { id: 4, file: "04-unit-converter.js", name: "Conversor de Unidades", color: "var(--orange)", component: "UnitConverter" },
  { id: 5, file: "05-calculator.js", name: "Calculadora Simple", color: "var(--pink)", component: "Calculator" },
  { id: 6, file: "06-coffee-shop.js", name: "Tienda de Caf\u00e9s", color: "var(--purple)", component: "CoffeeShop" },
  { id: 7, file: "07-movie-search.js", name: "Buscador de Pel\u00edculas", color: "var(--blue)", component: "MovieSearch" },
  { id: 8, file: "08-quote-generator.js", name: "Generador de Frases", color: "var(--green)", component: "QuoteGenerator" },
  { id: 9, file: "09-expense-tracker.js", name: "Control de Gastos", color: "var(--orange)", component: "ExpenseTracker" },
  { id: 10, file: "10-theme-selector.js", name: "Selector de Temas", color: "var(--blue)", component: "ThemeSelector" },
];

const DESCRIPTIONS = {
  Counter: "Contador con botones de acci\u00f3n, selector de color y validaci\u00f3n para no bajar de 0.",
  RegistrationForm: "Formulario con nombre, email y edad. Muestra los datos guardados y permite limpiarlo.",
  TodoList: "Agrega, completa y elimina tareas. Muestra el total y las completadas.",
  UnitConverter: "Convierte entre km/millas y \u00b0C/\u00b0F, con resultado en tiempo real.",
  Calculator: "Operaciones b\u00e1sicas (+, \u2212, \u00d7, \u00f7) con bot\u00f3n de limpiar y validaci\u00f3n de divisi\u00f3n por 0.",
  CoffeeShop: "Selecciona productos, agr\u00e9galos al carrito y revisa el total a pagar.",
  MovieSearch: "Filtra una lista de pel\u00edculas mientras escribes en el buscador.",
  QuoteGenerator: "Muestra una frase aleatoria y permite agregar nuevas frases a la lista.",
  ExpenseTracker: "Registra gastos con descripci\u00f3n y monto, y calcula el total gastado.",
  ThemeSelector: "Cambia entre tema claro, oscuro y colorido para ver la interfaz adaptarse.",
};

function App() {
  const h = React.createElement;
  const [activeId, setActiveId] = React.useState(1);
  const active = EXERCISES.find((e) => e.id === activeId);
  const ActiveComponent = window.Exercises[active.component];

  return h("div", { className: "app-shell" },
    h("aside", { className: "sidebar" },
      h("div", { className: "brand" },
        h("svg", { className: "brand-atom", viewBox: "0 0 40 40", fill: "none" },
          h("circle", { cx: 20, cy: 20, r: 3.2, fill: "#34d9e8" }),
          h("ellipse", { cx: 20, cy: 20, rx: 16, ry: 6.5, stroke: "#34d9e8", strokeWidth: 1.6 }),
          h("ellipse", { cx: 20, cy: 20, rx: 16, ry: 6.5, stroke: "#34d9e8", strokeWidth: 1.6, transform: "rotate(60 20 20)" }),
          h("ellipse", { cx: 20, cy: 20, rx: 16, ry: 6.5, stroke: "#34d9e8", strokeWidth: 1.6, transform: "rotate(120 20 20)" })
        ),
        h("div", { className: "brand-title" }, "10 Ejercicios de React", h("span", null, "useState \u00b7 pr\u00e1ctico"))
      ),
      h("div", { className: "folder-label" }, "\ud83d\udcc1 exercises"),
      h("ul", { className: "nav-list" },
        EXERCISES.map((ex) => h("li", { key: ex.id },
          h("button", {
            className: "nav-item" + (ex.id === activeId ? " active" : ""),
            onClick: () => setActiveId(ex.id),
          },
            h("span", { className: "nav-index" }, String(ex.id).padStart(2, "0")),
            h("span", { className: "nav-dot", style: { background: ex.color } }),
            h("span", { className: "nav-filename" }, ex.name),
            h("span", { className: "nav-ext" }, ".js")
          )
        ))
      ),
      h("div", { className: "sidebar-footer" }, "10/10 ejercicios \u00b7 React + useState", h("br"), "Sin build tools \u2014 abre index.html directo.")
    ),
    h("main", { className: "main" },
      h("div", { className: "editor-window" },
        h("div", { className: "editor-titlebar" },
          h("div", { className: "titlebar-dots" }, h("span"), h("span"), h("span")),
          h("span", { className: "titlebar-filename" }, active.file),
          h("span", { className: "titlebar-accent", style: { color: active.color, borderColor: active.color } }, "Ejercicio " + String(active.id).padStart(2, "0"))
        ),
        h("div", { className: "editor-body" },
          h("div", { className: "exercise-header" },
            h("div", { className: "exercise-badge", style: { background: active.color } }, active.id),
            h("div", null,
              h("h2", { className: "exercise-title" }, active.name),
              h("p", { className: "exercise-desc" }, DESCRIPTIONS[active.component])
            )
          ),
          h(ActiveComponent)
        )
      )
    )
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(React.createElement(App));
