import React from 'react'

const ProfileIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5.5 18.5a6.5 6.5 0 0 1 13 0" />
  </svg>
)

export default function Navbar() {
  return (
    <nav style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '20px 120px',
      borderBottom: '0.5px solid rgba(255,255,255,0.08)',
      position: 'relative',
      zIndex: 10,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
        {/* Logo */}
        <div style={{
          width: 187,
          height: 25,
          display: 'flex',
          alignItems: 'center',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '2px',
          color: '#fff',
        }}>
          FINANCEVIEWER 
        </div>

      </div>

      <button
        type="button"
        aria-label="Open profile"
        style={{
          width: 38,
          height: 38,
          borderRadius: '9999px',
          border: '0.5px solid rgba(255,255,255,0.16)',
          background: 'rgba(255,255,255,0.06)',
          color: 'rgba(255,255,255,0.9)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          backdropFilter: 'blur(20px)',
          transition: 'all 0.2s ease',
        }}
      >
        <ProfileIcon />
      </button>
      
    </nav>
  )
}
