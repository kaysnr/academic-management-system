// src/components/ProgramLeaderAuth.jsx
import React, { useState } from "react";
import "../style/ProgramLeaderAuth.css";

function ProgramLeaderAuth({ onLogin }) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 🔑 Demo credentials
    if (formData.email === "pl@university.edu" && formData.password === "pl123") {
      onLogin({
        id: "PL001",
        firstName: "Prof. Robert",
        lastName: "Anderson",
        email: formData.email,
        faculty: "Engineering",
        department: "Computer Science",
        role: "Program Leader"
      });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="pl-auth-container">
      <div className="pl-auth-card">
        <h2>Program Leader Login</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Program Leader Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <p className="demo-note">
          💡 Demo: <strong>pl@university.edu</strong> / <strong>pl123</strong>
        </p>
      </div>
    </div>
  );
}

export default ProgramLeaderAuth;