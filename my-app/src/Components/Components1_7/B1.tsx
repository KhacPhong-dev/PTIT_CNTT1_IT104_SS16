import React from "react";
import "./B1.css";

function B1() {
  const subjects = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

  return (
    <div className="b1-container">
      <h1 className="b1-title">📚 Danh sách môn học</h1>
      <div className="b1-list">
        {subjects.map((subject, index) => (
          <div key={index} className="b1-item">
            {subject}
          </div>
        ))}
      </div>
    </div>
  );
};

export default B1;
