// src/components/PrincipalLecturerReports.jsx
import React, { useState } from "react";

function PrincipalLecturerReports({ principalLecturerId }) {
  const [feedback, setFeedback] = useState({});

  // Mock data - replace with API call in real app
  const lectureReports = [
    {
      id: "rep-001",
      lecturer: "Dr. Sarah Williams",
      lecturerId: "lec-001",
      course: "Advanced React Development",
      courseCode: "CS401",
      date: "2025-09-25",
      week: "Week 3",
      topic: "State Management with Context API",
      outcomes: "Students learned to manage global state using React Context and understand provider patterns.",
      recommendations: "Practice more complex state scenarios with multiple contexts.",
      actualPresent: 24,
      totalRegistered: 28,
      venue: "Lab 301",
      scheduledTime: "10:00-12:00"
    },
    {
      id: "rep-002",
      lecturer: "Dr. James Chen",
      lecturerId: "lec-002",
      course: "Database Systems",
      courseCode: "CS305",
      date: "2025-09-24",
      week: "Week 4",
      topic: "Database Normalization",
      outcomes: "Students understood 1NF, 2NF, and 3NF concepts and can apply them to real-world scenarios.",
      recommendations: "Provide more real-world examples of normalization in enterprise systems.",
      actualPresent: 32,
      totalRegistered: 35,
      venue: "Room 205",
      scheduledTime: "14:00-16:00"
    },
    {
      id: "rep-003",
      lecturer: "Dr. Sarah Williams",
      lecturerId: "lec-001",
      course: "Advanced React Development",
      courseCode: "CS401",
      date: "2025-09-22",
      week: "Week 2",
      topic: "Component Lifecycle and Hooks",
      outcomes: "Students mastered useEffect, useState, and custom hooks for side effects management.",
      recommendations: "Introduce error boundaries and suspense patterns in next session.",
      actualPresent: 26,
      totalRegistered: 28,
      venue: "Lab 301",
      scheduledTime: "10:00-12:00"
    }
  ];

  const handleFeedbackChange = (reportId, value) => {
    setFeedback({ ...feedback, [reportId]: value });
  };

  const handleSubmitFeedback = (reportId) => {
    console.log(`Feedback submitted for report ${reportId}:`, feedback[reportId]);
    alert("Feedback submitted successfully to lecturer!");
    // In real app: API call to save feedback
    setFeedback({ ...feedback, [reportId]: "" });
  };

  return (
    <div className="dashboard-card">
      <h2>📝 Lecture Reports</h2>
      <p className="subtitle">Review and provide feedback on lecture reports from your faculty</p>
      
      {lectureReports.map(report => (
        <div key={report.id} className="report-card">
          {/* Report Header */}
          <div className="report-header">
            <div className="report-title-section">
              <h3>{report.course} ({report.courseCode})</h3>
              <p className="report-meta">
                <span className="lecturer-name">by {report.lecturer}</span>
                <span className="report-date">• {report.date} ({report.week})</span>
              </p>
            </div>
            <div className="attendance-badge">
              {report.actualPresent}/{report.totalRegistered} present
            </div>
          </div>

          {/* Report Details */}
          <div className="report-details">
            <div className="detail-row">
              <span className="detail-label">Topic:</span>
              <span className="detail-value">{report.topic}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Venue & Time:</span>
              <span className="detail-value">{report.venue}, {report.scheduledTime}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Learning Outcomes:</span>
              <span className="detail-value">{report.outcomes}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Recommendations:</span>
              <span className="detail-value">{report.recommendations}</span>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="feedback-section">
            <h4>Provide Feedback to Lecturer</h4>
            <textarea
              className="feedback-textarea"
              value={feedback[report.id] || ""}
              onChange={(e) => handleFeedbackChange(report.id, e.target.value)}
              placeholder="Share your constructive feedback, suggestions, or praise..."
              rows="3"
            />
            <button 
              className="submit-feedback-btn"
              onClick={() => handleSubmitFeedback(report.id)}
              disabled={!feedback[report.id]?.trim()}
            >
              Submit Feedback
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default PrincipalLecturerReports;