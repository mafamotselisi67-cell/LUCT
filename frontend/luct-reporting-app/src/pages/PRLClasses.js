import React, { useEffect, useState } from 'react';
import axios from 'axios';

function PRLClasses() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setError('No authentication token found');
          setLoading(false);
          return;
        }

        const response = await axios.get('http://localhost:5000/api/classes', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setClasses(response.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch classes:', err);
        setError('Failed to load classes');
        setLoading(false);
      }
    };

    fetchClasses();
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
          🏫 All Classes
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

      {classes.length === 0 ? (
        <div className="alert alert-info" style={{ fontFamily: 'Arial, sans-serif' }}>
          No classes found.
        </div>
      ) : (
        <div className="card shadow-sm">
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0" style={{ fontFamily: 'Arial, sans-serif', fontSize: '16px' }}>
                <thead style={{ backgroundColor: '#f8f9fa', color: '#2c3e50' }}>
                  <tr>
                    <th className="border-0 py-3 px-4">Class Name</th>
                    <th className="border-0 py-3 px-4">Course</th>
                    <th className="border-0 py-3 px-4">Lecturer</th>
                    <th className="border-0 py-3 px-4">Students</th>
                    <th className="border-0 py-3 px-4">Module</th>
                    <th className="border-0 py-3 px-4">Schedule</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map((cls) => (
                    <tr key={cls.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                      <td className="py-3 px-4 fw-bold" style={{ color: '#2c3e50' }}>
                        {cls.name}
                      </td>
                      <td className="py-3 px-4">
                        {cls.course_name}
                      </td>
                      <td className="py-3 px-4">
                        <div>
                          <strong>{cls.lecturer_name}</strong>
                          {cls.lecturer_email && (
                            <br />
                          )}
                          {cls.lecturer_email && (
                            <small className="text-muted">{cls.lecturer_email}</small>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        {cls.enrolled_students || 0}/{cls.total_students}
                      </td>
                      <td className="py-3 px-4">
                        {cls.module || 'Not assigned'}
                      </td>
                      <td className="py-3 px-4">
                        {cls.schedule || 'Not set'}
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

export default PRLClasses;
