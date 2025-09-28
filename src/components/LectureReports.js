// src/components/LectureReports.jsx
import React from "react";

function LectureReports({ studentId }) {
  const reports = [
    {
      id: 1,
      title: "Advanced React Patterns",
      date: "2025-09-25",
      outcomes: "Learned custom hooks and context API",
      recommendations: "Review useEffect cleanup patterns"
    }
  ];

  return (
    <div className="dashboard-card">
      <h2>📚 Lecture Reports</h2>
      {reports.map(report => (
        <div key={report.id} className="report-card">
          <h3>{report.title}</h3>
          <p><strong>Date:</strong> {report.date}</p>
          <p><strong>Outcomes:</strong> {report.outcomes}</p>
          <p><strong>Recommendations:</strong> {report.recommendations}</p>
        </div>
      ))}
    </div>
  );
}

export default LectureReports;