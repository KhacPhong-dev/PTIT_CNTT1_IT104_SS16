import React, { useState } from "react";
import "./B6.css";

function B6() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={isDarkMode ? "dark-theme" : "light-theme"}>
      <p>{isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}</p>
      <button onClick={toggleTheme}>Chuyển theme</button>
    </div>
  );
}

export default B6;
