import React from 'react';

const Spinner = ({ fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="spinner-overlay">
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: '0.9rem' }}>Loading...</p>
        </div>
      </div>
    );
  }
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
      <div className="spinner" />
    </div>
  );
};

export default Spinner;
