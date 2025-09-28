// src/components/Classes.jsx
import React from "react";

function Classes({ lecturerId }) {
  const classes = [
    {
      id: 1,
      courseName: "Advanced React Development",
      courseCode: "CS401",
      schedule: "Mon & Wed, 10:00-12:00",
      venue: "Lab 301",
      students: 24,
      totalRegistered: 28
    },
    {
      id: 2,
      courseName: "Database Systems",
      courseCode: "CS305",
      schedule: "Tue & Thu, 14:00-16:00",
      venue: "Room 205",
      students: 32,
      totalRegistered: 35
    }
  ];

  return (
    <div className="dashboard-card">
      <h2>📚 Assigned Classes</h2>
      {classes.map(cls => (
        <div key={cls.id} className="class-item">
          <h3>{cls.courseName} ({cls.courseCode})</h3>
          <div className="class-details">
            <div className="class-detail">
              <strong>Schedule</strong>
              <span>{cls.schedule}</span>
            </div>
            <div className="class-detail">
              <strong>Venue</strong>
              <span>{cls.venue}</span>
            </div>
            <div className="class-detail">
              <strong>Students</strong>
              <span>{cls.students} / {cls.totalRegistered} registered</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Classes;