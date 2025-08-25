import React, { useState } from "react";
import "./B5.css";

function B5() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState<null | {
    name: string;
    email: string;
    age: number;
  }>(null);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = () => {
    setError("");
    setSubmittedData(null);

    if (!validateEmail(email)) {
      setError("⚠️ Email không hợp lệ");
      return;
    }

    const parsedAge = Number(age);
    if (isNaN(parsedAge) || parsedAge < 0) {
      setError("⚠️ Tuổi không được âm");
      return;
    }

    setSubmittedData({ name, email, age: parsedAge });
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setAge("");
    setError("");
    setSubmittedData(null);
  };

  return (
    <div className="b5-wrapper">
      <h2>📋 Nhập thông tin người dùng</h2>
      <input
        type="text"
        placeholder="Họ tên"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="Tuổi"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <div className="b5-buttons">
        <button onClick={handleSubmit}>Gửi</button>
        <button onClick={handleReset}>Xóa tất cả</button>
      </div>
      {error && <p className="b5-error">{error}</p>}
      {submittedData && (
        <div className="b5-result">
          <h3>✅ Thông tin đã nhập:</h3>
          <p>Họ tên: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Tuổi: {submittedData.age}</p>
        </div>
      )}
    </div>
  );
}

export default B5;
