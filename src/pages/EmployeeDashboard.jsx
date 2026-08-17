import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useEmployees } from '../context/EmployeeContext.jsx'

export default function EmployeeDashboard() {
  const { currentUser, logout } = useAuth()
  const { employees } = useEmployees()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Match logged-in user to their personal employee record
  const myRecord =
    employees.find((emp) => emp.userId === currentUser?.id) ||
    employees.find(
      (emp) =>
        emp.email &&
        currentUser?.email &&
        emp.email.toLowerCase() === currentUser.email.toLowerCase()
    )

  const profile = {
    name: myRecord?.name || currentUser?.fullName || currentUser?.username || 'Employee',
    role: myRecord?.role || 'Employee',
    department: myRecord?.department || '—',
    email: myRecord?.email || currentUser?.email || 'No email on file',
    phone: myRecord?.phone || '—',
    joined: myRecord?.joined || '—',
    id: myRecord?.id || currentUser?.id || '—',
    status: 'Active',
  }

  const initials = profile.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="screen emp-dash">
      {/* Top bar */}
      <header className="topbar emp-topbar">
        <div>
          <h1>Employee Dashboard</h1>
          <p className="welcome-line">Welcome back, {profile.name.split(' ')[0]} 👋</p>
        </div>
        <div className="topbar-right">
          <div className="user-chip">
            <div className="avatar small">{initials}</div>
            <div>
              <div className="chip-name">{profile.name}</div>
              <div className="chip-role">{profile.role}</div>
            </div>
          </div>
          <button className="btn-ghost" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      {/* Blue welcome banner */}
      <div className="welcome-banner">
        <div className="welcome-banner-text">
          <span className="banner-eyebrow">Employee Portal</span>
          <h2>Welcome, {profile.name.split(' ')[0]}!</h2>
          <p>Here you can view your employee information and manage your profile.</p>
        </div>
        <div className="welcome-banner-icon">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6" />
            <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* 4 quick info cards */}
      <div className="stat-row">
        <div className="stat-card">
          <div className="stat-icon blue">ID</div>
          <div>
            <div className="stat-label">Employee ID</div>
            <div className="stat-value">{profile.id}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div>
            <div className="stat-label">Status</div>
            <div className="stat-value">{profile.status}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">⌂</div>
          <div>
            <div className="stat-label">Department</div>
            <div className="stat-value">{profile.department}</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon amber">📅</div>
          <div>
            <div className="stat-label">Joining Date</div>
            <div className="stat-value">{profile.joined}</div>
          </div>
        </div>
      </div>

      {/* Personal Information panel */}
      <div className="card personal-panel">
        <div className="panel-head">
          <div>
            <h3>Personal Information</h3>
            <p className="muted small">Your registered employee details</p>
          </div>
          <button className="btn-primary" type="button">🙋🏽</button>
        </div>

        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Full Name</span>
            <span className="info-value">{profile.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Employee ID</span>
            <span className="info-value mono">{profile.id}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email Address</span>
            <span className="info-value">{profile.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Phone Number</span>
            <span className="info-value">{profile.phone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Department</span>
            <span className="info-value">{profile.department}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Designation</span>
            <span className="info-value">{profile.role}</span>
          </div>
        </div>
      </div>
    </div>
  )
}