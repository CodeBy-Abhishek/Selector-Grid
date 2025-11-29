import React, { useState } from "react";
import "./ColorGrid.css";

const ColorGrid = () => {
  const [colors, setColors] = useState(Array(25).fill("gray"));

  const toggleColor = (index) => {
    const newColors = [...colors];
    newColors[index] = newColors[index] === "gray" ? "skyblue" : "gray";
    setColors(newColors);
  };

  return (
    <div className="grid-container">
      {colors.map((color, index) => (
        <div
          key={index}
          className="grid-item"
          style={{ backgroundColor: color }}
          onClick={() => toggleColor(index)}
        ></div>
      ))}
    </div>
  );
};

export default ColorGrid;
