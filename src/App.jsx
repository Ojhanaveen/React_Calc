import { useState } from "react";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setExpression((prev) => prev + value);
  };

  const handleClear = () => {
    setExpression("");
    setResult("");
  };

  const handleEqual = () => {
    try {
      if (expression.trim() === "") {
        setResult("Error");
        return;
      }
      // eslint-disable-next-line no-eval
      const evalResult = eval(expression);
      setResult(evalResult);
    } catch (error) {
      setResult("Error");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        backgroundColor: "#2c3e50",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          textAlign: "center",
          width: "250px",
        }}
      >
        <h2 style={{ marginBottom: "15px" }}>React Calculator</h2>

        {/* Input field */}
        <input
          type="text"
          value={expression}
          readOnly
          style={{
            width: "100%",
            height: "35px",
            fontSize: "18px",
            marginBottom: "10px",
            textAlign: "right",
            paddingRight: "10px",
          }}
        />

        {/* Result div */}
        <div
          style={{
            minHeight: "25px",
            fontSize: "20px",
            fontWeight: "bold",
            marginBottom: "15px",
            textAlign: "right",
          }}
        >
          {result}
        </div>

        {/* Buttons grid - 4x4 */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "10px",
          }}
        >
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("+")}>+</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("-")}>-</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("*")}>*</button>

          <button onClick={handleClear}>C</button>
          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={handleEqual}>=</button>
          <button onClick={() => handleClick("/")}>/</button>
        </div>
      </div>
    </div>
  );
}

export default App;
