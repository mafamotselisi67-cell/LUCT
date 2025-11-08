import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PRLCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found');
          setLoading(false);
          return;
        }

        const response = await axios.get('http://localhost:5000/api/courses/all-with-lectures', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setCourses(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch courses:', err);
        setError('Failed to load courses');
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0" style={{ fontFamily: 'Arial, sans-serif', fontWeight: 'bold', color: '#2c3e50' }}>
          📚 All Courses & Lectures
        </h2>
        <button
          className="btn"
          style={{
            backgroundColor: '#3498db',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '5px',
            fontFamily: 'Arial, sans-serif',
            fontWeight: 'bold'
          }}
          onClick={() => window.location.reload()}
        >
          🔄 Refresh
        </button>
      </div>

      {courses.length === 0 ? (
        <div className="alert alert-info" style={{ fontFamily: 'Arial, sans-serif' }}>
          No courses found.
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px' }}>
                <thead style={{ backgroundColor: '#f8f9fa', color: '#2c3e50' }}>
                  <tr>
                    <th className="border-0 py-3 px-4">Course Title</th>
                    <th className="border-0 py-3 px-4">Description</th>
                    <th className="border-0 py-3 px-4">Stream</th>
                    <th className="border-0 py-3 px-4">Lectures</th>
                    <th className="border-0 py-3 px-4">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((course) => (
                    <tr key={course.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td className="py-3 px-4 fw-bold" style={{ color: '#2c3e50' }}>
                        {course.title}
                      </td>
                      <td className="py-3 px-4" style={{ maxWidth: '300px' }}>
                        {course.description}
                      </td>
                      <td className="py-3 px-4">
                        {course.stream}
                      </td>
                      <td className="py-3 px-4">
                        {course.lectures.length === 0 ? (
                          <span className="text-muted">No lectures assigned</span>
                        ) : (
                          <div>
                            {course.lectures.map((lecture, index) => (
                              <div key={lecture.id} className="mb-2 p-2 border rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                <div className="d-flex justify-content-between align-items-start">
                                  <div>
                                    <strong>{lecture.name}</strong>
                                    <br />
                                    <small className="text-muted">
                                      Lecturer: {lecture.lecturer_name}
                                      {lecture.lecturer_email && ` (${lecture.lecturer_email})`}
                                    </small>
                                    <br />
                                    <small className="text-muted">
                                      Students: {lecture.total_students} | Schedule: {lecture.schedule}
                                    </small>
                                    {lecture.module && (
                                      <>
                                        <br />
                                        <small className="text-muted">Module: {lecture.module}</small>
                                      </>
                                    )}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4 text-muted">
                        {new Date(course.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PRLCourses;
