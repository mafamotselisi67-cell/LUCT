import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/auth');
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#001f3f', // Navy blue background
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      textAlign: 'center',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '800px',
        margin: '0 auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
          <span style={{ fontSize: '4rem', marginRight: '20px' }}>🎓</span>
          <h1 style={{
            fontSize: '4rem',
            fontWeight: 'bold',
            color: '#ffffff',
            margin: '0'
          }}>
            LUCT Faculty Portal
          </h1>
        </div>

        <p style={{
          fontSize: '1.5rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6'
        }}>
          Streamline lecture reporting, monitoring, and faculty management
        </p>

        <button
          onClick={handleGetStarted}
          style={{
            backgroundColor: '#0074D9', // Lighter blue for button
            color: 'white',
            border: 'none',
            padding: '15px 40px',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            borderRadius: '8px',
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            fontFamily: 'Arial, sans-serif'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#0056a3'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#0074D9'}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default LandingPage;
