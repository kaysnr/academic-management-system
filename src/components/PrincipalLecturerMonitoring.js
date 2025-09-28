// src/components/PrincipalLecturerReports.jsx
import React, { useState } from "react";

function PrincipalLecturerReports({ principalLecturerId }) {
  const [feedback, setFeedback] = useState({});
  const [expandedReports, setExpandedReports] = useState(new Set());

  // Mock data - replace with API call in real application
  const lectureReports = [
    {
      id: "rep-001",
      lecturer: "Dr. Sarah Williams",
      lecturerId: "lec-001",
      faculty: "Engineering",
      department: "Computer Science",
      course: "Advanced React Development",
      courseCode: "CS401",
      date: "2025-09-25",
      week: "Week 3",
      topic: "State Management with Context API",
      outcomes: "Students learned to manage global state using React Context and understand provider patterns. They can now implement custom hooks for state management and avoid prop drilling.",
      recommendations: "Practice more complex state scenarios with multiple contexts. Introduce Redux Toolkit in the next session for comparison.",
      actualPresent: 24,
      totalRegistered: 28,
      venue: "Lab 301",
      scheduledTime: "10:00-12:00",
      submittedAt: "2025-09-25 14:30",
      hasFeedback: false,
      feedback: ""
    },
    {
      id: "rep-002",
      lecturer: "Dr. James Chen",
      lecturerId: "lec-002",
      faculty: "Engineering",
      department: "Computer Science",
      course: "Database Systems",
      courseCode: "CS305",
      date: "2025-09-24",
      week: "Week 4",
      topic: "Database Normalization",
      outcomes: "Students understood 1NF, 2NF, and 3NF concepts and can apply them to real-world scenarios. They successfully normalized a sample database schema during the practical session.",
      recommendations: "Provide more real-world examples of normalization in enterprise systems. Include a case study of denormalization trade-offs.",
      actualPresent: 32,
      totalRegistered: 35,
      venue: "Room 205",
      scheduledTime: "14:00-16:00",
      submittedAt: "2025-09-24 17:15",
      hasFeedback: true,
      feedback: "Excellent coverage of normalization concepts. Consider adding more visual examples of the normalization process for better student understanding."
    },
    {
      id: "rep-003",
      lecturer: "Dr. Sarah Williams",
      lecturerId: "lec-001",
      faculty: "Engineering",
      department: "Computer Science",
      course: "Advanced React Development",
      courseCode: "CS401",
      date: "2025-09-22",
      week: "Week 2",
      topic: "Component Lifecycle and Hooks",
      outcomes: "Students mastered useEffect, useState, and custom hooks for side effects management. They can now handle cleanup functions and dependency arrays correctly.",
      recommendations: "Introduce error boundaries and suspense patterns in next session. Provide more debugging exercises for common hook mistakes.",
      actualPresent: 26,
      totalRegistered: 28,
      venue: "Lab 301",
      scheduledTime: "10:00-12:00",
      submittedAt: "2025-09-22 13:45",
      hasFeedback: false,
      feedback: ""
    },
    {
      id: "rep-004",
      lecturer: "Dr. Maria Rodriguez",
      lecturerId: "lec-003",
      faculty: "Business",
      department: "Business Administration",
      course: "Strategic Management",
      courseCode: "BUS401",
      date: "2025-09-23",
      week: "Week 5",
      topic: "Competitive Advantage Analysis",
      outcomes: "Students learned to conduct SWOT analysis and Porter's Five Forces framework. They applied these tools to analyze a real company's competitive position.",
      recommendations: "Include more international case studies to broaden perspective. Invite guest speaker from industry for practical insights.",
      actualPresent: 18,
      totalRegistered: 22,
      venue: "Room 101",
      scheduledTime: "09:00-11:00",
      submittedAt: "2025-09-23 12:20",
      hasFeedback: false,
      feedback: ""
    }
  ];

  const toggleExpand = (reportId) => {
    const newExpanded = new Set(expandedReports);
    if (newExpanded.has(reportId)) {
      newExpanded.delete(reportId);
    } else {
      newExpanded.add(reportId);
    }
    setExpandedReports(newExpanded);
  };

  const handleFeedbackChange = (reportId, value) => {
    setFeedback({ ...feedback, [reportId]: value });
  };

  const handleSubmitFeedback = (reportId) => {
    console.log(`Feedback submitted for report ${reportId}:`, feedback[reportId]);
    alert("Feedback submitted successfully to lecturer!");
    // In real app: API call to save feedback
    setFeedback({ ...feedback, [reportId]: "" });
  };

  const getAttendanceStatus = (present, total) => {
    const percentage = (present / total) * 100;
    if (percentage >= 85) return { text: "Excellent", color: "#4caf50" };
    if (percentage >= 70) return { text: "Good", color: "#8bc34a" };
    if (percentage >= 50) return { text: "Fair", color: "#ff9800" };
    return { text: "Poor", color: "#f44336" };
  };

  return (
    <div className="dashboard-card">
      <h2>📝 Lecture Reports</h2>
      <p className="subtitle">
        Review reports submitted by lecturers and provide constructive feedback
      </p>
      
      <div className="reports-summary">
        <div className="summary-item">
          <span className="summary-label">Total Reports</span>
          <span className="summary-value">{lectureReports.length}</span>
        </div>
        <div className="summary-item">
          <span className="summary-label">Pending Feedback</span>
          <span className="summary-value">
            {lectureReports.filter(r => !r.hasFeedback).length}
          </span>
        </div>
        <div className="summary-item">
          <span className="summary-label">This Week</span>
          <span className="summary-value">
            {lectureReports.filter(r => 
              new Date(r.date) >= new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
            ).length}
          </span>
        </div>
      </div>

      {lectureReports.map(report => {
        const attendanceStatus = getAttendanceStatus(report.actualPresent, report.totalRegistered);
        const isExpanded = expandedReports.has(report.id);
        
        return (
          <div key={report.id} className="report-card">
            {/* Report Header */}
            <div className="report-header">
              <div className="report-info">
                <h3 className="report-course">
                  {report.course} ({report.courseCode})
                </h3>
                <div className="report-meta">
                  <span className="lecturer-name">by {report.lecturer}</span>
                  <span className="report-date">• {report.date} ({report.week})</span>
                  <span className="faculty-dept">
                    {report.faculty} • {report.department}
                  </span>
                </div>
              </div>
              
              <div className="report-actions">
                <div className="attendance-badge" style={{ backgroundColor: attendanceStatus.color }}>
                  {report.actualPresent}/{report.totalRegistered} present
                  <span className="attendance-status">({attendanceStatus.text})</span>
                </div>
                <button 
                  className="expand-btn"
                  onClick={() => toggleExpand(report.id)}
                  aria-label={isExpanded ? "Collapse report" : "Expand report"}
                >
                  {isExpanded ? '▲' : '▼'}
                </button>
              </div>
            </div>

            {/* Collapsible Details */}
            {isExpanded && (
              <div className="report-details">
                <div className="detail-grid">
                  <div className="detail-item">
                    <span className="detail-label">Topic Taught</span>
                    <span className="detail-value">{report.topic}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Venue & Time</span>
                    <span className="detail-value">{report.venue}, {report.scheduledTime}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Submitted</span>
                    <span className="detail-value">{report.submittedAt}</span>
                  </div>
                </div>

                <div className="detail-section">
                  <h4>Learning Outcomes</h4>
                  <p className="outcomes-text">{report.outcomes}</p>
                </div>

                <div className="detail-section">
                  <h4>Recommendations</h4>
                  <p className="recommendations-text">{report.recommendations}</p>
                </div>
              </div>
            )}

            {/* Feedback Section */}
            <div className="feedback-section">
              {report.hasFeedback && (
                <div className="existing-feedback">
                  <h4>Your Previous Feedback</h4>
                  <div className="feedback-content">
                    <p>"{report.feedback}"</p>
                    <div className="feedback-meta">
                      <span className="feedback-date">Submitted on {new Date(report.submittedAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div className="new-feedback">
                <h4>{report.hasFeedback ? "Add Additional Feedback" : "Provide Feedback to Lecturer"}</h4>
                <textarea
                  className="feedback-textarea"
                  value={feedback[report.id] || ""}
                  onChange={(e) => handleFeedbackChange(report.id, e.target.value)}
                  placeholder="Share your constructive feedback, suggestions for improvement, or praise for excellent work..."
                  rows="3"
                />
                <button 
                  className="submit-feedback-btn"
                  onClick={() => handleSubmitFeedback(report.id)}
                  disabled={!feedback[report.id]?.trim()}
                >
                  {report.hasFeedback ? "Submit Additional Feedback" : "Submit Feedback"}
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default PrincipalLecturerReports;