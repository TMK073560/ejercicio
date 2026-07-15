window.Exercises = window.Exercises || {};

window.Exercises.Calculator = function Calculator() {
  const h = React.createElement;
  const [display, setDisplay] = React.useState("0");
  const [firstOperand, setFirstOperand] = React.useState(null);
  const [operator, setOperator] = React.useState(null);
  const [waitingForSecond, setWaitingForSecond] = React.useState(false);
  const [error, setError] = React.useState("");

  function inputDigit(digit) {
    setError("");
    if (waitingForSecond) {
      setDisplay(digit);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === "0" ? digit : display + digit);
    }
  }

  function inputDot() {
    if (waitingForSecond) {
      setDisplay("0.");
      setWaitingForSecond(false);
      return;
    }
    if (display.indexOf(".") === -1) setDisplay(display + ".");
  }

  function calculate(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "\u2212": return a - b;
      case "\u00d7": return a * b;
      case "\u00f7": return b === 0 ? "Error" : a / b;
      default: return b;
    }
  }

  function chooseOperator(nextOperator) {
    const inputValue = parseFloat(display);
    setError("");

    if (firstOperand === null) {
      setFirstOperand(inputValue);
    } else if (!waitingForSecond) {
      const result = calculate(firstOperand, inputValue, operator);
      if (result === "Error") {
        setError("No se puede dividir por 0.");
        setDisplay("0");
        setFirstOperand(null);
        setOperator(null);
        setWaitingForSecond(false);
        return;
      }
      setDisplay(String(result));
      setFirstOperand(result);
    }

    setWaitingForSecond(true);
    setOperator(nextOperator);
  }

  function handleEquals() {
    if (operator === null || firstOperand === null) return;
    const inputValue = parseFloat(display);
    const result = calculate(firstOperand, inputValue, operator);
    if (result === "Error") {
      setError("No se puede dividir por 0.");
      setDisplay("0");
      setFirstOperand(null);
      setOperator(null);
      setWaitingForSecond(false);
      return;
    }
    setError("");
    setDisplay(String(result));
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecond(false);
  }

  function handleClear() {
    setDisplay("0");
    setFirstOperand(null);
    setOperator(null);
    setWaitingForSecond(false);
    setError("");
  }

  const buttons = ["7","8","9","\u00f7","4","5","6","\u00d7","1","2","3","\u2212","0",".","=","+"];

  return h("div", { className: "stack" },
    h("div", {
      className: "card",
      style: { textAlign: "right", fontFamily: "var(--font-display)", fontSize: 34, fontWeight: 700, padding: "22px 20px", overflowX: "auto" },
    }, display),
    error && h("div", { className: "error-text", style: { textAlign: "right" } }, error),
    h("div", { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 } },
      buttons.map((label) => {
        const isOperator = ["\u00f7", "\u00d7", "\u2212", "+"].indexOf(label) !== -1;
        const isEquals = label === "=";
        return h("button", {
          key: label,
          className: "btn",
          onClick: () => {
            if (label === ".") return inputDot();
            if (isEquals) return handleEquals();
            if (isOperator) return chooseOperator(label);
            return inputDigit(label);
          },
          style: {
            padding: "14px 0",
            fontSize: 16,
            background: isEquals ? "var(--pink)" : isOperator ? "var(--panel)" : "var(--bg)",
            border: "1px solid var(--border)",
            color: "var(--text)",
          },
        }, label);
      })
    ),
    h("button", { className: "btn btn-ghost", onClick: handleClear }, "Limpiar (C)")
  );
};
