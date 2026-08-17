import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

export default function ProtectedRoute({ role, children }) {
  const { currentUser, initializing } = useAuth()

  if (initializing) return null

  if (!currentUser) {
    return <Navigate to={role === 'admin' ? '/login/admin' : '/login/user'} replace />
  }
  if (role && currentUser.role !== role) {
    return <Navigate to="/" replace />
  }
  return children
}
