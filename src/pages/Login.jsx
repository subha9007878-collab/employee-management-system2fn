import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login({ role }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = login(username, password)
    if (!result.ok) {
      setError(result.error)
      return
    }
    if (result.user.role === 'admin') {
      navigate('/admin/crud')
    } else {
      if (role === 'admin') {
        setError('This account is not an admin account.')
        return
      }
      navigate('/dashboard')
    }
  }

  return (
    <div className="screen center">
      <div className="card form-card">
        <span className="eyebrow">{role === 'admin' ? 'Admin Access' : 'Welcome Back'}</span>
        <h2>Login</h2>

        <form onSubmit={handleSubmit}>
          <label className="field">
            <span>Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
            />
          </label>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </label>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-primary full">Log in</button>
        </form>

        {role !== 'admin' && (
          <p className="switch-text">
            New? <Link to="/register">Register</Link>
          </p>
        )}

        <Link to="/" className="back-link">← Back to Dashboard</Link>
      </div>
    </div>
  )
}
