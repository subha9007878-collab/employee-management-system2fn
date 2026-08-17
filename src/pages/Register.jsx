import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useEmployees } from '../context/EmployeeContext.jsx'

export default function Register() {
  const [form, setForm] = useState({ fullName: '', username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const { register } = useAuth()
  const { addEmployee } = useEmployees()
  const navigate = useNavigate()

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const result = register(form)
    if (!result.ok) {
      setError(result.error)
      return
    }

    // Create linked employee record so the user only sees their own data
    addEmployee({
      name: form.fullName.trim(),
      role: 'Employee',
      department: 'General',
      email: form.email?.trim() || '',
      joined: new Date().toISOString().slice(0, 10),
      phone: '',
      userId: result.user.id,
    })

    navigate('/dashboard')
  }

  return (
    <div className="screen center">
      <div className="card form-card">
        <span className="eyebrow">Create Account</span>
        <h2>Register</h2>

        <form onSubmit={handleSubmit}>
          <label className="field">
            <span>Full Name</span>
            <input type="text" value={form.fullName} onChange={update('fullName')} placeholder="Enter Your Name" required />
          </label>

          <label className="field">
            <span>Username</span>
            <input type="text" value={form.username} onChange={update('username')} placeholder="Choose a username" required />
          </label>

          <label className="field">
            <span>Email</span>
            <input type="email" value={form.email} onChange={update('email')} placeholder="yourEmail@gmail.com" required />
          </label>

          <label className="field">
            <span>Password</span>
            <input type="password" value={form.password} onChange={update('password')} placeholder="Choose a password" required />
          </label>

          {error && <p className="error-text">{error}</p>}

          <button type="submit" className="btn-primary full">Create account</button>
        </form>

        <p className="switch-text">
          Already have an account? <Link to="/login/user">Log in</Link>
        </p>
        <Link to="/" className="back-link">← Back to Dashboard</Link>
      </div>
    </div>
  )
}
