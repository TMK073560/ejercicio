window.Exercises = window.Exercises || {};

window.Exercises.ExpenseTracker = function ExpenseTracker() {
  const h = React.createElement;
  const [expenses, setExpenses] = React.useState([
    { id: 1, description: "Transporte", amount: 1500 },
    { id: 2, description: "Almuerzo", amount: 4000 },
    { id: 3, description: "Cine", amount: 3500 },
  ]);
  const [description, setDescription] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [error, setError] = React.useState("");

  function addExpense() {
    const desc = description.trim();
    const amt = parseFloat(amount);

    if (!desc) {
      setError("Ingresa una descripci\u00f3n.");
      return;
    }
    if (isNaN(amt) || amt <= 0) {
      setError("Ingresa un monto v\u00e1lido mayor a 0.");
      return;
    }

    setExpenses((prev) => [...prev, { id: Date.now(), description: desc, amount: amt }]);
    setDescription("");
    setAmount("");
    setError("");
  }

  function deleteExpense(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  function formatCLP(n) {
    return "$" + n.toLocaleString("es-CL");
  }

  return h("div", { className: "stack" },
    h("div", { className: "card" },
      h("div", { className: "field" },
        h("label", { htmlFor: "exp-desc" }, "Descripci\u00f3n"),
        h("input", {
          id: "exp-desc",
          placeholder: "Nuevo gasto",
          value: description,
          onChange: (e) => setDescription(e.target.value),
        })
      ),
      h("div", { className: "row", style: { alignItems: "flex-end" } },
        h("div", { className: "field", style: { flex: 1, marginBottom: 0 } },
          h("label", { htmlFor: "exp-amount" }, "Monto"),
          h("input", {
            id: "exp-amount",
            type: "number",
            placeholder: "$ 0",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
          })
        ),
        h("button", { className: "btn", onClick: addExpense, style: { background: "var(--orange)" } }, "Agregar")
      ),
      error && h("div", { className: "error-text", style: { marginTop: 10 } }, error)
    ),
    expenses.length === 0
      ? h("div", { className: "empty-state" }, "No hay gastos registrados.")
      : h("div", { className: "stack", style: { gap: 8 } },
          expenses.map((e) => h("div", { key: e.id, className: "list-item" },
            h("span", { style: { flex: 1, fontSize: 14 } }, e.description),
            h("span", { style: { fontSize: 14 } }, formatCLP(e.amount)),
            h("button", {
              className: "icon-btn",
              onClick: () => deleteExpense(e.id),
              "aria-label": "Eliminar " + e.description,
              style: { width: 28, height: 28, fontSize: 13, color: "var(--pink)" },
            }, "\u2715")
          ))
        ),
    h("div", {
      className: "row-between",
      style: { background: "var(--orange)", color: "#0a0e1a", borderRadius: 10, padding: "14px 18px", fontWeight: 600 },
    },
      h("span", null, "Total gastado"),
      h("span", null, formatCLP(total))
    )
  );
};
