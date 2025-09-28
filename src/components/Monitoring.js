// src/components/Monitoring.jsx
import React from "react";

function Monitoring({ lecturerId }) {
  return (
    <div className="dashboard-card">
      <h2>📊 Teaching Progress Monitoring</h2>
      
      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-label">Lectures Delivered</div>
          <div className="stat-value">12</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Attendance</div>
          <div className="stat-value">87%</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Avg. Rating</div>
          <div className="stat-value">4.6</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Courses</div>
          <div className="stat-value">2</div>
        </div>
      </div>

      {/* Attendance Trend */}
      <div className="dashboard-card" style={{ marginTop: '20px' }}>
        <h3>📈 Weekly Attendance Trend</h3>
        <div style={{ height: '200px', background: '#334155', borderRadius: '8px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', padding: '20px 0' }}>
          {[75, 82, 88, 91, 85, 89, 92].map((value, index) => (
            <div key={index} style={{ 
              width: '30px', 
              background: '#0ea5e9', 
              borderRadius: '4px 4px 0 0',
              height: `${value}%`,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-start',
              color: 'white',
              fontWeight: '600',
              fontSize: '0.8rem'
            }}>
              {value}%
            </div>
          ))}
        </div>
      </div>

      {/* Coverage */}
      <div className="dashboard-card" style={{ marginTop: '20px' }}>
        <h3>📚 Topic Coverage</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '8px', padding: '10px', background: '#334155', borderRadius: '6px' }}>
            <strong>Week 1-3:</strong> React Fundamentals ✅
          </li>
          <li style={{ marginBottom: '8px', padding: '10px', background: '#334155', borderRadius: '6px' }}>
            <strong>Week 4-6:</strong> State Management ✅
          </li>
          <li style={{ marginBottom: '8px', padding: '10px', background: '#334155', borderRadius: '6px' }}>
            <strong>Week 7-9:</strong> Advanced Patterns ✅
          </li>
          <li style={{ marginBottom: '8px', padding: '10px', background: '#334155', borderRadius: '6px' }}>
            <strong>Week 10-12:</strong> Performance Optimization ⏳
          </li>
        </ul>
      </div>

      {/* Feedback */}
      <div className="dashboard-card" style={{ marginTop: '20px' }}>
        <h3>💬 Student Feedback</h3>
        <div style={{ background: '#334155', padding: '16px', borderRadius: '8px', marginBottom: '12px' }}>
          <p>"Excellent explanations and practical examples!"</p>
          <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>— CS401 Student, Week 8</div>
        </div>
        <div style={{ background: '#334155', padding: '16px', borderRadius: '8px' }}>
          <p>"Could provide more challenging exercises."</p>
          <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>— CS305 Student, Week 6</div>
        </div>
      </div>
    </div>
  );
}

export default Monitoring;