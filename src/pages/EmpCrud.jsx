import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useEmployees } from '../context/EmployeeContext.jsx'

const emptyForm = { name: '', role: '', department: '', email: '', joined: '', phone: '' }

export default function EmpCrud() {
  const { currentUser, logout } = useAuth()
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useEmployees()
  const navigate = useNavigate()

  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [query, setQuery] = useState('')

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.role.trim()) return

    if (editingId) {
      updateEmployee(editingId, form)
    } else {
      addEmployee(form)
    }
    resetForm()
  }

  const startEdit = (emp) => {
    setEditingId(emp.id)
    setForm({
      name: emp.name,
      role: emp.role,
      department: emp.department || '',
      email: emp.email || '',
      joined: emp.joined || '',
      phone: emp.phone || '',
    })
  }

  const handleDelete = (id) => {
    if (editingId === id) resetForm()
    deleteEmployee(id)
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const filtered = employees.filter((emp) =>
    `${emp.name} ${emp.role} ${emp.department}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="screen">
      <header className="topbar">
        <div>
          <span className="eyebrow">Admin</span>
          <h1>EMP CRUD Operations</h1>
        </div>
        <div className="topbar-right">
          <span className="who">Signed in as {currentUser?.fullName || currentUser?.username}</span>
          <button className="btn-ghost" onClick={handleLogout}>Log out</button>
        </div>
      </header>

      <div className="crud-layout">
        <div className="card">
          <h3>{editingId ? 'Edit Employee' : 'Add Employee'}</h3>
          <form onSubmit={handleSubmit}>
            <label className="field">
              <span>Full Name</span>
              <input type="text" value={form.name} onChange={update('name')} placeholder="e.g. Sam Chen" required />
            </label>
            <label className="field">
              <span>Role / Title</span>
              <input type="text" value={form.role} onChange={update('role')} placeholder="e.g. Backend Engineer" required />
            </label>
            <label className="field">
              <span>Department</span>
              <input type="text" value={form.department} onChange={update('department')} placeholder="e.g. Engineering" />
            </label>
            <label className="field">
              <span>Email</span>
              <input type="email" value={form.email} onChange={update('email')} placeholder="e.g. sam@company.com" />
            </label>
            <label className="field">
              <span>Phone</span>
              <input type="text" value={form.phone} onChange={update('phone')} placeholder="e.g. +1 555-0100" />
            </label>
            <label className="field">
              <span>Joined Date</span>
              <input type="date" value={form.joined} onChange={update('joined')} />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Save changes' : 'Add employee'}
              </button>
              {editingId && (
                <button type="button" className="btn-ghost" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="card table-card">
          <div className="table-head-row">
            <h3>Employee Records ({employees.length})</h3>
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, role, department…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Joined</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={7} className="empty-row">No matching employees.</td>
                  </tr>
                )}
                {filtered.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.name}</td>
                    <td>{emp.role}</td>
                    <td>{emp.department}</td>
                    <td>{emp.email}</td>
                    <td>{emp.phone || '—'}</td>
                    <td>{emp.joined}</td>
                    <td className="row-actions">
                      <button className="btn-link" onClick={() => startEdit(emp)}>Edit</button>
                      <button className="btn-link danger" onClick={() => handleDelete(emp.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
