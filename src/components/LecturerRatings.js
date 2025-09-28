// src/components/LecturerRatings.jsx
import React, { useState } from "react";

function LecturerRatings({ lecturerId }) {
  const [selectedRating, setSelectedRating] = useState(null);
  const [comments, setComments] = useState("");

  const handleRatingSelect = (rating) => {
    setSelectedRating(rating);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Rating submitted:", { rating: selectedRating, comments });
    alert("Rating submitted successfully!");
    setSelectedRating(null);
    setComments("");
  };

  return (
    <div className="dashboard-card">
      <h2>⭐ Rate Class Performance</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="rating-section">
          <h3>Overall Class Engagement</h3>
          <div className="rating-options">
            {["Poor", "Fair", "Good", "Very Good", "Excellent"].map((label, index) => (
              <div
                key={index}
                className={`rating-option ${selectedRating === index + 1 ? 'selected' : ''}`}
                onClick={() => handleRatingSelect(index + 1)}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="rating-section">
          <h3>Class Participation</h3>
          <div className="rating-options">
            {["Very Low", "Low", "Medium", "High", "Very High"].map((label, index) => (
              <div
                key={index}
                className={`rating-option ${selectedRating === index + 1 ? 'selected' : ''}`}
                onClick={() => handleRatingSelect(index + 1)}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        <div className="rating-section">
          <h3>Additional Comments</h3>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            placeholder="Share your observations about the class..."
            rows="4"
            style={{
              width: '100%',
              padding: '12px',
              background: '#334155',
              border: '1px solid #475569',
              borderRadius: '8px',
              color: 'white',
              resize: 'vertical'
            }}
          />
        </div>

        <button type="submit" className="submit-report-btn" disabled={!selectedRating}>
          Submit Rating
        </button>
      </form>

      <div style={{ marginTop: '24px' }}>
        <h3>📥 Export Reports</h3>
        <button className="export-btn">
          📊 Export to Excel
        </button>
        <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '8px' }}>
          Download all your lecture reports in Excel format
        </p>
      </div>
    </div>
  );
}

export default LecturerRatings;