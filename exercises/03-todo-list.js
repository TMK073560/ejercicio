window.Exercises = window.Exercises || {};

window.Exercises.TodoList = function TodoList() {
  const h = React.createElement;
  const [tasks, setTasks] = React.useState([
    { id: 1, text: "Estudiar React", done: true },
    { id: 2, text: "Hacer ejercicios", done: false },
    { id: 3, text: "Leer documentaci\u00f3n", done: true },
  ]);
  const [newTask, setNewTask] = React.useState("");

  function addTask() {
    const text = newTask.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: Date.now(), text, done: false }]);
    setNewTask("");
  }

  function toggleTask(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? Object.assign({}, t, { done: !t.done }) : t)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") addTask();
  }

  return h("div", { className: "stack" },
    h("div", { className: "row" },
      h("input", {
        style: {
          flex: 1,
          background: "var(--bg)",
          border: "1px solid var(--border)",
          borderRadius: 8,
          color: "var(--text)",
          padding: "10px 12px",
          fontSize: 14,
        },
        placeholder: "Nueva tarea...",
        value: newTask,
        onChange: (e) => setNewTask(e.target.value),
        onKeyDown: handleKeyDown,
      }),
      h("button", {
        className: "icon-btn",
        onClick: addTask,
        "aria-label": "Agregar tarea",
        style: { background: "var(--green)", color: "#0a0e1a", borderColor: "var(--green)" },
      }, "+")
    ),
    tasks.length === 0
      ? h("div", { className: "empty-state" }, "No tienes tareas. \u00a1Agrega la primera!")
      : h("div", { className: "stack", style: { gap: 8 } },
          tasks.map((task) => h("div", { key: task.id, className: "list-item" },
            h("button", {
              onClick: () => toggleTask(task.id),
              "aria-label": task.done ? "Marcar como pendiente" : "Marcar como completada",
              style: {
                width: 20,
                height: 20,
                borderRadius: "50%",
                border: "2px solid " + (task.done ? "var(--green)" : "var(--border)"),
                background: task.done ? "var(--green)" : "transparent",
                color: "#0a0e1a",
                fontSize: 11,
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              },
            }, task.done ? "\u2713" : ""),
            h("span", {
              style: {
                flex: 1,
                textDecoration: task.done ? "line-through" : "none",
                color: task.done ? "var(--text-faint)" : "var(--text)",
                fontSize: 14,
              },
            }, task.text),
            h("button", {
              className: "icon-btn",
              onClick: () => deleteTask(task.id),
              "aria-label": "Eliminar tarea",
              style: { width: 28, height: 28, fontSize: 13 },
            }, "\u2715")
          ))
        ),
    h("div", { className: "pill", style: { alignSelf: "flex-start" } },
      "Total: " + tasks.length + " tareas \u00b7 " + tasks.filter((t) => t.done).length + " completadas"
    )
  );
};
