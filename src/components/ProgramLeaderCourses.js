// src/components/ProgramLeaderCourses.jsx
import React, { useState } from "react";

function ProgramLeaderCourses({ programLeaderId }) {
  const [newCourse, setNewCourse] = useState({
    name: "",
    code: "",
    credits: "",
    semester: ""
  });
  const [selectedLecturer, setSelectedLecturer] = useState({});

  const courses = [
    { id: 1, name: "Advanced React Development", code: "CS401", credits: 3, semester: "Fall 2025" },
    { id: 2, name: "Database Systems", code: "CS305", credits: 3, semester: "Fall 2025" }
  ];

  const lecturers = [
    { id: "lec-001", name: "Dr. Sarah Williams" },
    { id: "lec-002", name: "Dr. James Chen" }
  ];

  const handleCourseChange = (e) => {
    setNewCourse({ ...newCourse, [e.target.name]: e.target.value });
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    console.log("Adding course:", newCourse);
    alert("Course added successfully!");
    setNewCourse({ name: "", code: "", credits: "", semester: "" });
  };

  const handleAssignLecturer = (courseId, lecturerId) => {
    console.log(`Assigning lecturer ${lecturerId} to course ${courseId}`);
    alert("Lecturer assigned successfully!");
    setSelectedLecturer({ ...selectedLecturer, [courseId]: lecturerId });
  };

  return (
    <div className="dashboard-card">
      <h2>📚 Course Management</h2>
      
      <form onSubmit={handleAddCourse} className="dashboard-card">
        <h3>Add New Course</h3>
        <div className="form-grid">
          <input
            type="text"
            name="name"
            placeholder="Course Name"
            value={newCourse.name}
            onChange={handleCourseChange}
            required
          />
          <input
            type="text"
            name="code"
            placeholder="Course Code"
            value={newCourse.code}
            onChange={handleCourseChange}
            required
          />
          <input
            type="number"
            name="credits"
            placeholder="Credits"
            value={newCourse.credits}
            onChange={handleCourseChange}
            required
          />
          <select
            name="semester"
            value={newCourse.semester}
            onChange={handleCourseChange}
            required
            className="form-select"
          >
            <option value="">Select Semester</option>
            <option value="Fall 2025">Fall 2025</option>
            <option value="Spring 2026">Spring 2026</option>
          </select>
        </div>
        <button type="submit" className="submit-btn">
          Add Course
        </button>
      </form>

      <h3>Existing Courses</h3>
      {courses.map(course => (
        <div key={course.id} className="course-item">
          <h3>{course.name} ({course.code})</h3>
          <p><strong>Credits:</strong> {course.credits} • <strong>Semester:</strong> {course.semester}</p>
          
          <div className="lecturer-assignment">
            <select
              className="lecturer-select"
              value={selectedLecturer[course.id] || ""}
              onChange={(e) => setSelectedLecturer({ ...selectedLecturer, [course.id]: e.target.value })}
            >
              <option value="">Assign Lecturer</option>
              {lecturers.map(lecturer => (
                <option key={lecturer.id} value={lecturer.id}>
                  {lecturer.name}
                </option>
              ))}
            </select>
            <button 
              className="assign-btn"
              onClick={() => handleAssignLecturer(course.id, selectedLecturer[course.id])}
              disabled={!selectedLecturer[course.id]}
            >
              Assign
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProgramLeaderCourses;