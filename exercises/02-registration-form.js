window.Exercises = window.Exercises || {};

window.Exercises.RegistrationForm = function RegistrationForm() {
  const h = React.createElement;
  const [form, setForm] = React.useState({ nombre: "", email: "", edad: "" });
  const [submitted, setSubmitted] = React.useState(null);

  function updateField(field, value) {
    setForm((prev) => Object.assign({}, prev, { [field]: value }));
  }

  function handleSubmit() {
    setSubmitted(form);
  }

  function handleClear() {
    setForm({ nombre: "", email: "", edad: "" });
    setSubmitted(null);
  }

  const hasData = submitted && (submitted.nombre || submitted.email || submitted.edad);

  return h("div", { className: "stack" },
    h("div", { className: "card" },
      h("div", { className: "field" },
        h("label", { htmlFor: "reg-nombre" }, "Nombre"),
        h("input", {
          id: "reg-nombre",
          type: "text",
          placeholder: "Tu nombre",
          value: form.nombre,
          onChange: (e) => updateField("nombre", e.target.value),
        })
      ),
      h("div", { className: "field" },
        h("label", { htmlFor: "reg-email" }, "Email"),
        h("input", {
          id: "reg-email",
          type: "email",
          placeholder: "tu@email.com",
          value: form.email,
          onChange: (e) => updateField("email", e.target.value),
        })
      ),
      h("div", { className: "field" },
        h("label", { htmlFor: "reg-edad" }, "Edad"),
        h("input", {
          id: "reg-edad",
          type: "number",
          placeholder: "0",
          value: form.edad,
          onChange: (e) => updateField("edad", e.target.value),
        })
      ),
      h("div", { className: "row" },
        h("button", { className: "btn", onClick: handleSubmit }, "Guardar"),
        h("button", { className: "btn btn-ghost", onClick: handleClear }, "Limpiar formulario")
      )
    ),
    hasData
      ? h("div", { className: "card" },
          h("div", { className: "pill", style: { marginBottom: 10, display: "inline-block" } }, "Datos guardados"),
          h("div", { className: "stack", style: { gap: 6, fontSize: 14 } },
            h("div", null, h("strong", null, "Nombre: "), submitted.nombre || "\u2014"),
            h("div", null, h("strong", null, "Email: "), submitted.email || "\u2014"),
            h("div", null, h("strong", null, "Edad: "), submitted.edad || "\u2014")
          )
        )
      : h("div", { className: "empty-state" }, "Completa el formulario y presiona \"Guardar\" para ver los datos aqu\u00ed.")
  );
};
