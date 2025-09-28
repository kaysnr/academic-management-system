// src/components/PrincipalRatings.jsx
import React, { useState } from "react";

function PrincipalRatings({ principalLecturerId }) {
  const [lecturerRatings, setLecturerRatings] = useState({});
  const [classRatings, setClassRatings] = useState({});

  const lecturers = [
    { id: 1, name: "Dr. Sarah Williams", course: "Advanced React Development" },
    { id: 2, name: "Dr. James Chen", course: "Database Systems" }
  ];

  const classes = [
    { id: 1, name: "CS401 - Advanced React", students: 28 },
    { id: 2, name: "CS305 - Database Systems", students: 35 }
  ];

  const handleLecturerRating = (lecturerId, rating) => {
    setLecturerRatings({ ...lecturerRatings, [lecturerId]: rating });
  };

  const handleClassRating = (classId, rating) => {
    setClassRatings({ ...classRatings, [classId]: rating });
  };

  const handleSubmitRatings = () => {
    console.log("Lecturer Ratings:", lecturerRatings);
    console.log("Class Ratings:", classRatings);
    alert("Ratings submitted successfully!");
  };

  return (
    <div className="dashboard-card">
      <h2>⭐ Performance Ratings</h2>
      
      {/* Rate Lecturers */}
      <div className="rating-section">
        <h3>Rate Lecturer Performance</h3>
        <div className="rating-cards">
          {lecturers.map(lecturer => (
            <div key={lecturer.id} className="rating-card">
              <h4>{lecturer.name}</h4>
              <p>{lecturer.course}</p>
              <div className="rating-options">
                {[1, 2, 3, 4, 5].map(rating => (
                  <div
                    key={rating}
                    className={`rating-option ${lecturerRatings[lecturer.id] === rating ? 'selected' : ''}`}
                    onClick={() => handleLecturerRating(lecturer.id, rating)}
                  >
                    {rating} ⭐
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rate Classes */}
      <div className="rating-section">
        <h3>Rate Class Performance</h3>
        <div className="rating-cards">
          {classes.map(cls => (
            <div key={cls.id} className="rating-card">
              <h4>{cls.name}</h4>
              <p>{cls.students} students enrolled</p>
              <div className="rating-options">
                {[1, 2, 3, 4, 5].map(rating => (
                  <div
                    key={rating}
                    className={`rating-option ${classRatings[cls.id] === rating ? 'selected' : ''}`}
                    onClick={() => handleClassRating(cls.id, rating)}
                  >
                    {rating} ⭐
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        className="submit-feedback-btn"
        onClick={handleSubmitRatings}
        disabled={Object.keys(lecturerRatings).length === 0 && Object.keys(classRatings).length === 0}
      >
        Submit All Ratings
      </button>
    </div>
  );
}

export default PrincipalRatings;