// src/components/LectureReportForm.jsx
import React from 'react';
import './LecturerPortal.css'; // We'll define the CSS separately

function LectureReportForm() {
  return (
    <form className="report-form">
      <h2>Lecture Report Form</h2>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="department">Department</label>
          <input type="text" id="department" placeholder="Engineering" />
        </div>
        <div className="form-group">
          <label htmlFor="lecturer">Lecturer</label>
          <input type="text" id="lecturer" placeholder="Dr. Sarah Williams" />
        </div>
        <div className="form-group">
          <label htmlFor="class-name">Class Name</label>
          <input type="text" id="class-name" placeholder="Class Name" />
        </div>
        <div className="form-group">
          <label htmlFor="course-name">Course Name</label>
          <input type="text" id="course-name" placeholder="Course Name" />
        </div>
        <div className="form-group">
          <label htmlFor="course-code">Course Code</label>
          <input type="text" id="course-code" placeholder="Course Code" />
        </div>
        <div className="form-group">
          <label htmlFor="week">Week</label>
          <input type="text" id="week" placeholder="Week --, ----" />
        </div>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input type="text" id="date" placeholder="mm/dd/yyyy" />
        </div>
        <div className="form-group">
          <label htmlFor="students-present">Actual Students Present</label>
          <input type="number" id="students-present" />
        </div>
        <div className="form-group">
          <label htmlFor="students-registered">Total Registered Students</label>
          <input type="number" id="students-registered" />
        </div>
        <div className="form-group">
          <label htmlFor="venue">Venue of Class</label>
          <input type="text" id="venue" placeholder="Venue of class" />
        </div>
        <div className="form-group">
          <label htmlFor="time">Scheduled Lecture Time</label>
          <input type="text" id="time" placeholder="Scheduled lecture time" />
        </div>
        <div className="form-group">
          <label htmlFor="topic">Topic Taught</label>
          <textarea id="topic" placeholder="Topic taught"></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="outcomes">Learning Outcomes</label>
          <textarea id="outcomes" placeholder="Learning outcomes"></textarea>
        </div>
        <div className="form-group">
          <label htmlFor="recommendations">Recommendations</label>
          <textarea id="recommendations" placeholder="Recommendations"></textarea>
        </div>
      </div>

      <button type="submit" className="submit-report-btn">
        Submit Report
      </button>
    </form>
  );
}

export default LectureReportForm;