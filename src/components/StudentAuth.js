// src/components/StudentAuth.jsx
import React, { useState } from "react";
import "../style/StudentAuth.css";

function StudentAuth({ onLogin }) {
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
    
    // 🔑 Simple validation (replace with real auth later)
    if (formData.email === "student@university.edu" && formData.password === "password123") {
      // ✅ Successful login
      onLogin({
        id: "STU123",
        firstName: "Alex",
        lastName: "Johnson",
        email: formData.email,
        course: "Computer Science",
        faculty: "Engineering"
      });
    } else {
      // ❌ Invalid credentials
      setError("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Student Login</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Student Email"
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
          💡 Demo: Use <strong>student@university.edu</strong> / <strong>password123</strong>
        </p>
      </div>
    </div>
  );
}

export default StudentAuth;