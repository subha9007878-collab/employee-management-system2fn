import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext(null)

const USERS_KEY = 'ems_users'
const SESSION_KEY = 'ems_session'

const seedUsers = () => {
  const existing = localStorage.getItem(USERS_KEY)
  if (existing) return
  const defaultAdmin = {
    id: 'admin-1',
    username: 'admin',
    password: 'admin123',
    role: 'admin',
    fullName: 'System Administrator',
  }
  localStorage.setItem(USERS_KEY, JSON.stringify([defaultAdmin]))
}

const getUsers = () => {
  const raw = localStorage.getItem(USERS_KEY)
  return raw ? JSON.parse(raw) : []
}

const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    seedUsers()
    const session = localStorage.getItem(SESSION_KEY)
    if (session) {
      setCurrentUser(JSON.parse(session))
    }
    setInitializing(false)
  }, [])

  const login = (username, password) => {
    const users = getUsers()
    const found = users.find(
      (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
    )
    if (!found) {
      return { ok: false, error: 'Incorrect username or password.' }
    }
    const { password: _pw, ...safeUser } = found
    setCurrentUser(safeUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
    return { ok: true, user: safeUser }
  }

  const register = ({ username, password, fullName, email }) => {
    const users = getUsers()
    if (!username.trim() || !password.trim() || !fullName.trim()) {
      return { ok: false, error: 'Please fill in all required fields.' }
    }
    const exists = users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase())
    if (exists) {
      return { ok: false, error: 'That username is already taken.' }
    }
    const newUser = {
      id: `user-${Date.now()}`,
      username: username.trim(),
      password,
      fullName: fullName.trim(),
      email: email?.trim() || '',
      role: 'user',
    }
    const updated = [...users, newUser]
    saveUsers(updated)
    const { password: _pw, ...safeUser } = newUser
    setCurrentUser(safeUser)
    localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser))
    return { ok: true, user: safeUser }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem(SESSION_KEY)
  }

  return (
    <AuthContext.Provider value={{ currentUser, login, register, logout, initializing }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
