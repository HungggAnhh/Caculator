import React, { useState } from "react";
import Display from "./Display";
import Button from "./Button";

const CalculatorUI = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setInput("");
    } else if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+",
    "C"
  ];

  return (
    <div className="calculator">
      <h1>Máy tính React</h1>
      <Display value={input || "0"} />
      <div className="keypad">
        {buttons.map((btn, i) => (
          <Button key={i} label={btn} onClick={handleClick} />
        ))}
      </div>
    </div>
  );
};

export default CalculatorUI;
