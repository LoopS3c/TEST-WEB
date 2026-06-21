import React from 'react';

export default function CyberBackground() {
  return (
    <>
      <div className="cyber-grid-bg" />
      <div className="cyber-radial-overlay" />
      <div
        style={{
          position: 'fixed',
          top: '10%',
          right: '5%',
          width: '45vw',
          height: '45vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, transparent 70%)',
          filter: 'blur(100px)',
          zIndex: -3,
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'fixed',
          bottom: '5%',
          left: '2%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)',
          filter: 'blur(120px)',
          zIndex: -3,
          pointerEvents: 'none',
        }}
      />
    </>
  );
}
