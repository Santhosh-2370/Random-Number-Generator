import React, { useState } from "react";
import "./RandomNumberGenerator.css";

function RandomNumberGenerator() {
  const [number, setNumber] = useState(null);

  const generateRandomNumber = () => {
    setNumber(Math.floor(Math.random() * 100) + 1);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>
      <p className="number-display">
        {number === null ? "No number generated yet" : number}
      </p>
      <button className="generate-btn" onClick={generateRandomNumber}>
        Generate Random Number
      </button>
    </div>
  );
}

export default RandomNumberGenerator;
