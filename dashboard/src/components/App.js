import React from 'react';

const comingSoonStyle = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '60vh',
  color: '#888',
  textAlign: 'center',
  gap: '12px',
};

const Apps = () => {
  return (
    <div style={comingSoonStyle}>
      <span style={{ fontSize: '2.5rem' }}>🚧</span>
      <h3 style={{ color: '#444', margin: 0 }}>Apps</h3>
      <p style={{ margin: 0, fontSize: '0.95rem' }}>
        Working on it — this section will list partner apps and integrations.
      </p>
    </div>
  );
};

export default Apps;