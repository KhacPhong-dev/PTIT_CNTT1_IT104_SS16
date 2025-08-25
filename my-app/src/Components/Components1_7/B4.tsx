import React, { useState } from "react";
import "./B4.css";

function B4() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="b4-container">
      <p>Bạn đã click {count} lần</p>
      <button onClick={handleClick}>Click me</button>
    </div>
  );
}

export default B4;
