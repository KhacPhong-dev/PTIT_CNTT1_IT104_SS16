import React, { useState } from "react";
import "./B2.css";

function B2() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const toggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <div className="b2-container">
      <div className="b2-box">
        <p className="b2-message">
          {isLoggedIn
            ? "✅ Xin chào, User!"
            : "🔒 Vui lòng đăng nhập để tiếp tục."}
        </p>
        <button className="b2-button" onClick={toggleLogin}>
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    </div>
  );
}

export default B2;
