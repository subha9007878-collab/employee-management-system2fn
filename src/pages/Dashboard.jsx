import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <div className="home-hero">
      <div className="hero-content">
        
        {/* Left side - Text + Cards */}
        <div className="hero-text">
          <span className="eyebrow">Employee Management System</span>
          <h1>Welcome</h1>
          <p className="muted">Choose how you'd like to continue.</p>

          <div className="role-grid">
            <button className="role-card" onClick={() => navigate('/login/admin')}>
              <div className="role-icon admin-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <rect x="8.5" y="9.5" width="7" height="4.5" rx="0.6" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </div>
              <span className="role-label">Admin</span>
              <span className="role-desc">Manage employee records</span>
            </button>

            <button className="role-card" onClick={() => navigate('/login/user')}>
              <div className="role-icon user-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </div>
              <span className="role-label">Employee</span>
              <span className="role-desc">View your personal details</span>
            </button>
          </div>

          <p className="hint">Admin demo login: <code>admin</code> / <code>admin123</code></p>
        </div>

      {/* Right side - CSS Illustration */}
<div className="hero-illustration">
  <div className="illustration-card">
    <div className="person">
      <div className="head"></div>
      <div className="body"></div>
    </div>
    <div className="laptop">
      <div className="screen"></div>
      <div className="keyboard"></div>
    </div>
    <div className="floating-icon icon1">👤</div>
    <div className="floating-icon icon2">🔒</div>
    <div className="floating-icon icon3">👥</div>
  </div>
</div>
      </div>
    </div>
  )
}