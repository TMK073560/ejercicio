window.Exercises = window.Exercises || {};

window.Exercises.CoffeeShop = function CoffeeShop() {
  const h = React.createElement;
  const products = [
    { id: 1, name: "Cappuccino", price: 2500 },
    { id: 2, name: "Latte", price: 2000 },
    { id: 3, name: "Espresso", price: 1500 },
    { id: 4, name: "Mocha", price: 2800 },
  ];

  const [cart, setCart] = React.useState([]);

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => (item.id === product.id ? Object.assign({}, item, { qty: item.qty + 1 }) : item));
      }
      return [...prev, Object.assign({}, product, { qty: 1 })];
    });
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  function formatCLP(n) {
    return "$" + n.toLocaleString("es-CL");
  }

  return h("div", { className: "stack" },
    h("div", { className: "card", style: { padding: 0, overflow: "hidden" } },
      h("div", { style: { padding: "14px 18px", borderBottom: "1px solid var(--border)", fontWeight: 600 } }, "Cafeter\u00eda \u2615"),
      h("div", null,
        products.map((p) => h("div", { key: p.id, className: "row-between", style: { padding: "12px 18px", borderBottom: "1px solid var(--border)" } },
          h("div", null,
            h("div", { style: { fontSize: 14 } }, p.name),
            h("div", { className: "hint-text", style: { marginTop: 2 } }, formatCLP(p.price))
          ),
          h("button", {
            className: "icon-btn",
            onClick: () => addToCart(p),
            "aria-label": "Agregar " + p.name,
            style: { background: "var(--purple)", color: "#0a0e1a", borderColor: "var(--purple)" },
          }, "+")
        ))
      )
    ),
    cart.length > 0 && h("div", { className: "stack", style: { gap: 8 } },
      cart.map((item) => h("div", { key: item.id, className: "list-item" },
        h("span", { style: { flex: 1, fontSize: 14 } }, item.name + " ", h("span", { className: "hint-text" }, "x" + item.qty)),
        h("span", { style: { fontSize: 14 } }, formatCLP(item.price * item.qty)),
        h("button", {
          className: "icon-btn",
          onClick: () => removeFromCart(item.id),
          "aria-label": "Quitar " + item.name,
          style: { width: 28, height: 28, fontSize: 13 },
        }, "\u2715")
      ))
    ),
    h("div", {
      className: "row-between",
      style: { background: "var(--purple)", color: "#0a0e1a", borderRadius: 10, padding: "14px 18px", fontWeight: 600 },
    },
      h("span", null, "Carrito (" + count + ")"),
      h("span", null, "Total: " + formatCLP(total))
    )
  );
};
