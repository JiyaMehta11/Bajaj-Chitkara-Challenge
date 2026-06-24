import { useState } from "react";
import axios from "axios";
import "./App.css";
import ResponseCard from "./components/ResponseCard";

function App() {
  const [input, setInput] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    setLoading(true);
    setError("");
    setResponse(null);

    try {
      const arr = input
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line !== "");

      const res = await axios.post(
        "https://bajaj-chitkara-challenge-1.onrender.com/bfhl",
        {
          data: arr,
        }
      );

      setResponse(res.data);
    } catch (err) {
      setError("Failed to connect to API.");
      console.log(err);
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1 className="title">
        🌳 Tree Hierarchy Analyzer
      </h1>
<br></br>
      <p className="subtitle">
        Analyze Trees, Detect Cycles & Validate Graph Data
      </p>

      <div className="input-card">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Enter one edge per line

A->B
A->C
B->D
C->E
E->F

X->Y
Y->Z
Z->X`}
        />

        <button
          className="submit-btn"
          onClick={handleSubmit}
        >
          {loading
            ? "Processing..."
            : "Analyze Graph"}
        </button>
      </div>

      {loading && (
        <p className="loading">
          ⏳ Processing...
        </p>
      )}

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {response && (
        <ResponseCard data={response} />
      )}
    </div>
  );
}

export default App;