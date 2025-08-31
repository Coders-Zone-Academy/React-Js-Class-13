import { useState } from "react";
import "./App.css";
import Button from "./components/Button";

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  let val = 13;

  console.count("parent component rendered");

  return (
    <div>
      <h1>root component</h1>
      <h2>{name}</h2>
      <h4>you clicked {count} times</h4>
      <button type="button" onClick={() => setCount((prev) => prev + 1)}>
        Increase number
      </button>
      <input
        type="text"
        name="input"
        onChange={(e) => setName((prev) => e.target.value)}
      />
      <Button val={val} />
    </div>
  );
}

export default App;
