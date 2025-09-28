// src/components/Reports.jsx
import React, { useState } from "react";

function Reports({ lecturerId }) {
  const [reportData, setReportData] = useState({
    faculty: "Engineering",
    className: "",
    week: "",
    date: "",
    courseName: "",
    courseCode: "",
    lecturerName: "Dr. Sarah Williams",
    actualPresent: "",
    totalRegistered: "",
    venue: "",
    scheduledTime: "",
    topic: "",
    outcomes: "",
    recommendations: ""
  });

  const handleChange = (e) => {
    setReportData({ ...reportData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Report submitted:", reportData);
    alert("Report submitted successfully!");
    // Reset form
    setReportData({
      ...reportData,
      week: "",
      date: "",
      className: "",
      courseName: "",
      courseCode: "",
      actualPresent: "",
      totalRegistered: "",
      venue: "",
      scheduledTime: "",
      topic: "",
      outcomes: "",
      recommendations: ""
    });
  };

  return (
    <div className="dashboard-card">
      <h2>📝 Lecture Report Form</h2>
      <form onSubmit={handleSubmit} className="report-form">
        <input
          type="text"
          name="faculty"
          value={reportData.faculty}
          readOnly
          style={{ background: '#475569' }}
        />
        <input
          type="text"
          name="lecturerName"
          value={reportData.lecturerName}
          readOnly
          style={{ background: '#475569' }}
        />
        <input
          type="text"
          name="className"
          placeholder="Class Name"
          value={reportData.className}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="courseName"
          placeholder="Course Name"
          value={reportData.courseName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="courseCode"
          placeholder="Course Code"
          value={reportData.courseCode}
          onChange={handleChange}
          required
        />
        <input
          type="week"
          name="week"
          placeholder="Week of reporting"
          value={reportData.week}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          placeholder="Date of lecture"
          value={reportData.date}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="actualPresent"
          placeholder="Actual students present"
          value={reportData.actualPresent}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="totalRegistered"
          placeholder="Total registered students"
          value={reportData.totalRegistered}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="venue"
          placeholder="Venue of class"
          value={reportData.venue}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="scheduledTime"
          placeholder="Scheduled lecture time"
          value={reportData.scheduledTime}
          onChange={handleChange}
          required
        />
        <textarea
          name="topic"
          placeholder="Topic taught"
          value={reportData.topic}
          onChange={handleChange}
          required
        />
        <textarea
          name="outcomes"
          placeholder="Learning outcomes"
          value={reportData.outcomes}
          onChange={handleChange}
          required
        />
        <textarea
          name="recommendations"
          placeholder="Recommendations"
          value={reportData.recommendations}
          onChange={handleChange}
          required
        />
        <button type="submit" className="submit-report-btn">
          Submit Report
        </button>
      </form>
    </div>
  );
}

export default Reports;