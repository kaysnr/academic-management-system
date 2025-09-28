// src/components/LecturerAuth.jsx
import React, { useState } from "react";
import "../style/LecturerAuth.css";

function LecturerAuth({ onLogin }) {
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
    if (formData.email === "lecturer@university.edu" && formData.password === "lecturer123") {
      onLogin({
        id: "LEC456",
        firstName: "Dr. Sarah",
        lastName: "Williams",
        email: formData.email,
        faculty: "Engineering",
        department: "Computer Science"
      });
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="lecturer-auth-container">
      <div className="lecturer-auth-card">
        <h2>Lecturer Login</h2>
        
        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Lecturer Email"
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
          💡 Demo: <strong>lecturer@university.edu</strong> / <strong>lecturer123</strong>
        </p>
      </div>
    </div>
  );
}

export default LecturerAuth;