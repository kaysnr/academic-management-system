// src/components/PrincipalLecturerAuth.jsx
import React, { useState } from "react";
import "../style/PrincipalLecturerAuth.css";

function PrincipalLecturerAuth({ onLogin }) {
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
    if (formData.email === "prl@university.edu" && formData.password === "prl123") {
      onLogin({
        id: "PRL789",
        firstName: "Prof. Michael",
        lastName: "Thompson",
        email: formData.email,
        faculty: "Engineering",
        department: "Computer Science"
      });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="prl-auth-container">
      <div className="prl-auth-card">
        <h2>Principal Lecturer Login</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Principal Lecturer Email"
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
          💡 Demo: <strong>prl@university.edu</strong> / <strong>prl123</strong>
        </p>
      </div>
    </div>
  );
}

export default PrincipalLecturerAuth;