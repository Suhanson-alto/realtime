import { useState, useMemo } from "react";

const UseMemo = () => {
  const [count, setCount] = useState(0);
  const [input, setInput] = useState(0);

  function expensiveTask(num) {
    console.log("Inside Expensive Task");
    for (let i = 0; i <= 1000000000; i++) {}
    return num * 2;
  }
  let doubleValue = useMemo(() => expensiveTask(input), [input]);

  return (
    <>
      <div
        style={{
          padding: "30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "40px",
        }}
      >
        <button onClick={() => setCount(count + 1)}>Click Increase</button>
        <h1>Count: {count}</h1>

        <br />
      </div>
      <div
        style={{
          padding: "30px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "40px",
        }}
      >
        <input
          type="number"
          placeholder="Enter Number"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <br />
        <h2>Double: {doubleValue}</h2>
      </div>
    </>
  );
};

export default UseMemo;
