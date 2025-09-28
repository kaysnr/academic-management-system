// src/components/PrincipalLecturerRatings.jsx
import React, { useState } from "react";

function PrincipalLecturerRatings({ principalLecturerId }) {
  const [lecturerRatings, setLecturerRatings] = useState({});
  const [classRatings, setClassRatings] = useState({});

  // Mock data - replace with API in real app
  const lecturers = [
    {
      id: "lec-001",
      name: "Dr. Sarah Williams",
      course: "Advanced React Development",
      department: "Computer Science",
      overallRating: 4.6,
      totalReports: 12
    },
    {
      id: "lec-002",
      name: "Dr. James Chen",
      course: "Database Systems",
      department: "Computer Science",
      overallRating: 4.3,
      totalReports: 10
    }
  ];

  const classes = [
    {
      id: "cls-001",
      name: "CS401 - Advanced React Development",
      code: "CS401",
      students: 28,
      lecturesDelivered: 8,
      avgAttendance: 89
    },
    {
      id: "cls-002",
      name: "CS305 - Database Systems",
      code: "CS305",
      students: 35,
      lecturesDelivered: 8,
      avgAttendance: 91
    }
  ];

  const handleLecturerRating = (lecturerId, rating) => {
    setLecturerRatings({ ...lecturerRatings, [lecturerId]: rating });
  };

  const handleClassRating = (classId, rating) => {
    setClassRatings({ ...classRatings, [classId]: rating });
  };

  const handleSubmitAllRatings = () => {
    console.log("Principal Lecturer Ratings Submitted:");
    console.log("Lecturer Ratings:", lecturerRatings);
    console.log("Class Ratings:", classRatings);
    alert("Performance ratings submitted successfully!");
    // In real app: API call to save ratings
  };

  return (
    <div className="dashboard-card">
      <h2>⭐ Performance Ratings</h2>
      <p className="subtitle">Rate lecturer performance and class engagement</p>
      
      {/* Rate Lecturers Section */}
      <div className="rating-section">
        <h3>👨‍🏫 Rate Lecturer Performance</h3>
        <div className="rating-cards">
          {lecturers.map(lecturer => (
            <div key={lecturer.id} className="rating-card">
              <div className="rating-header">
                <h4>{lecturer.name}</h4>
                <div className="rating-stats">
                  <span className="current-rating">⭐ {lecturer.overallRating}</span>
                  <span className="reports-count">{lecturer.totalReports} reports</span>
                </div>
              </div>
              <p className="rating-course">{lecturer.course}</p>
              <p className="rating-department">{lecturer.department}</p>
              
              <div className="rating-scale">
                <span className="scale-label">Needs Improvement</span>
                <div className="rating-options">
                  {[1, 2, 3, 4, 5].map(rating => (
                    <button
                      key={rating}
                      className={`rating-option ${lecturerRatings[lecturer.id] === rating ? 'selected' : ''}`}
                      onClick={() => handleLecturerRating(lecturer.id, rating)}
                      aria-label={`Rate ${lecturer.name} ${rating} stars`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
                <span className="scale-label">Excellent</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rate Classes Section */}
      <div className="rating-section">
        <h3>📚 Rate Class Performance</h3>
        <div className="rating-cards">
          {classes.map(cls => (
            <div key={cls.id} className="rating-card">
              <div className="rating-header">
                <h4>{cls.name}</h4>
                <div className="class-stats">
                  <span className="students-count">{cls.students} students</span>
                  <span className="attendance-rate">{cls.avgAttendance}% avg attendance</span>
                </div>
              </div>
              <p className="rating-code">{cls.code}</p>
              <p className="lectures-delivered">{cls.lecturesDelivered} lectures delivered</p>
              
              <div className="rating-scale">
                <span className="scale-label">Poor</span>
                <div className="rating-options">
                  {[1, 2, 3, 4, 5].map(rating => (
                    <button
                      key={rating}
                      className={`rating-option ${classRatings[cls.id] === rating ? 'selected' : ''}`}
                      onClick={() => handleClassRating(cls.id, rating)}
                      aria-label={`Rate ${cls.name} ${rating} stars`}
                    >
                      {rating}
                    </button>
                  ))}
                </div>
                <span className="scale-label">Outstanding</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Submit Button */}
      <div className="submit-ratings-section">
        <button 
          className="submit-ratings-btn"
          onClick={handleSubmitAllRatings}
          disabled={Object.keys(lecturerRatings).length === 0 && Object.keys(classRatings).length === 0}
        >
          Submit All Ratings
        </button>
        <p className="submit-note">
          Your ratings will help improve teaching quality and student outcomes
        </p>
      </div>
    </div>
  );
}

export default PrincipalLecturerRatings;