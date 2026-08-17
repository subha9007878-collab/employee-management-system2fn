import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { EmployeeProvider } from './context/EmployeeContext.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Navbar from './components/Navbar.jsx'

import Dashboard from './pages/Dashboard.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import EmpCrud from './pages/EmpCrud.jsx'
import EmployeeDashboard from './pages/EmployeeDashboard.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'

export default function App() {
  return (
    <AuthProvider>
      <EmployeeProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/login/admin" element={<Login role="admin" />} />
          <Route path="/login/user" element={<Login role="user" />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/admin/crud"
            element={
              <ProtectedRoute role="admin">
                <EmpCrud />
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="user">
                <EmployeeDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </EmployeeProvider>
    </AuthProvider>
  )
}