import React from "react";

function StudentDashboard({ student, onLogout }) {
  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#161625',
      color: 'white',
      minHeight: '100vh'
    }}>
      <header style={{
        backgroundColor: '#1e1e2e',
        padding: '1.5rem',
        borderBottom: '1px solid #2d2d3f',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <h1 style={{ margin: 0, color: 'white', fontSize: '1.8rem' }}>🎓 Student Dashboard</h1>
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '4px'
        }}>
          <span>Welcome, {student.firstName}!</span>
          <span style={{
            background: '#7c4dff',
            padding: '4px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600'
          }}>
            {student.course} • {student.faculty}
          </span>
        </div>
      </header>

      <main style={{
        padding: '2rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '1.8rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Attendance */}
        <div style={{
          background: '#252536',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '1px solid #333'
        }}>
          <h2 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '1.4rem' }}>📊 Attendance Records</h2>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {[
              { date: "2025-09-20", lecture: "React Hooks", status: "Present" },
              { date: "2025-09-22", lecture: "State Management", status: "Absent" },
              { date: "2025-09-25", lecture: "Routing", status: "Present" }
            ].map((record, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '12px',
                background: '#2d2d3f',
                borderRadius: '8px'
              }}>
                <div>
                  <strong>{record.lecture}</strong>
                  <div>{record.date}</div>
                </div>
                <span style={{
                  padding: '4px 12px',
                  borderRadius: '20px',
                  fontWeight: '600',
                  fontSize: '0.85rem',
                  backgroundColor: record.status === 'Present' ? '#4caf50' : '#f44336',
                  color: 'white'
                }}>
                  {record.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Lecture Reports */}
        <div style={{
          background: '#252536',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '1px solid #333'
        }}>
          <h2 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '1.4rem' }}>📚 Lecture Reports</h2>
          {[
            {
              id: 1,
              title: "Advanced React Patterns",
              date: "2025-09-25",
              outcomes: "Learned custom hooks and context API",
              recommendations: "Review useEffect cleanup patterns"
            }
          ].map(report => (
            <div key={report.id} style={{
              background: '#2d2d3f',
              padding: '16px',
              borderRadius: '10px',
              marginTop: '12px'
            }}>
              <h3 style={{ color: 'white', margin: '0 0 8px 0' }}>{report.title}</h3>
              <p><strong>Date:</strong> {report.date}</p>
              <p><strong>Outcomes:</strong> {report.outcomes}</p>
              <p><strong>Recommendations:</strong> {report.recommendations}</p>
            </div>
          ))}
        </div>

        {/* Class Progress */}
        <div style={{
          background: '#252536',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '1px solid #333'
        }}>
          <h2 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '1.4rem' }}>📈 Class Progress</h2>
          <div style={{
            margin: '1.5rem 0'
          }}>
            <div style={{
              height: '12px',
              background: '#333',
              borderRadius: '6px',
              overflow: 'hidden',
              marginBottom: '8px'
            }}>
              <div 
                style={{
                  height: '100%',
                  background: 'linear-gradient(90deg, #7c4dff, #4fc3f7)',
                  borderRadius: '6px',
                  width: '75%'
                }}
              ></div>
            </div>
            <span style={{
              color: '#7c4dff',
              fontWeight: '600'
            }}>75% Complete</span>
          </div>
          <div style={{
            marginTop: '1rem'
          }}>
            <h4 style={{ color: '#e0e0ff', margin: '0 0 8px 0' }}>Topics Covered:</h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0
            }}>
              <li style={{ marginBottom: '4px' }}>React Fundamentals</li>
              <li style={{ marginBottom: '4px' }}>Component Lifecycle</li>
              <li style={{ marginBottom: '4px' }}>State Management</li>
              <li style={{ marginBottom: '4px' }}>Routing</li>
            </ul>
          </div>
        </div>

        {/* Ratings */}
        <div style={{
          background: '#252536',
          borderRadius: '12px',
          padding: '1.5rem',
          boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
          border: '1px solid #333'
        }}>
          <h2 style={{ color: 'white', marginBottom: '1.2rem', fontSize: '1.4rem' }}>⭐ Rate Your Experience</h2>
          <form style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem'
          }}>
            <div>
              <h3 style={{ color: '#e0e0ff', margin: '0 0 10px 0' }}>Lecture Rating</h3>
              <div style={{
                display: 'flex',
                gap: '4px'
              }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <span
                    key={star}
                    style={{
                      fontSize: '1.8rem',
                      color: star <= 4 ? '#ff9800' : '#444',
                      cursor: 'pointer'
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ color: '#e0e0ff', margin: '0 0 10px 0' }}>Lecturer Performance</h3>
              <div style={{
                display: 'flex',
                gap: '4px'
              }}>
                {[1, 2, 3, 4, 5].map(star => (
                  <span
                    key={star}
                    style={{
                      fontSize: '1.8rem',
                      color: star <= 5 ? '#ff9800' : '#444',
                      cursor: 'pointer'
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 style={{ color: '#e0e0ff', margin: '0 0 10px 0' }}>Course Experience</h3>
              <textarea
                placeholder="Share your thoughts..."
                rows="3"
                style={{
                  width: '100%',
                  padding: '10px',
                  background: '#2d2d3f',
                  border: '1px solid #444',
                  color: 'white',
                  borderRadius: '8px',
                  resize: 'vertical'
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                background: '#7c4dff',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '600',
                transition: 'background 0.2s'
              }}
            >
              Submit Feedback
            </button>
          </form>
        </div>
      </main>

      <footer style={{
        textAlign: 'center',
        padding: '1.5rem'
      }}>
        <button
          onClick={onLogout}
          style={{
            background: 'transparent',
            color: '#ff6b6b',
            border: '1px solid #ff6b6b',
            padding: '8px 20px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            transition: 'all 0.2s'
          }}
        >
          ← Back to Home
        </button>
      </footer>
    </div>
  );
}

export default StudentDashboard;