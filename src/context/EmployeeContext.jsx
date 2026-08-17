import React, { createContext, useContext, useEffect, useState } from 'react'

const EmployeeContext = createContext(null)
const EMP_KEY = 'ems_employees'

const seedEmployees = () => {
  const existing = localStorage.getItem(EMP_KEY)
  if (existing) return
  const seed = [
    {
      id: 'e1',
      name: 'Asha Rao',
      role: 'Frontend Engineer',
      department: 'Engineering',
      email: 'asha.rao@company.com',
      joined: '2023-02-14',
      phone: '+1 555-0101',
    },
    {
      id: 'e2',
      name: 'Miguel Torres',
      role: 'Product Designer',
      department: 'Design',
      email: 'miguel.torres@company.com',
      joined: '2022-08-01',
      phone: '+1 555-0102',
    },
    {
      id: 'e3',
      name: 'Priya Nair',
      role: 'HR Manager',
      department: 'Human Resources',
      email: 'priya.nair@company.com',
      joined: '2021-11-20',
      phone: '+1 555-0103',
    },
  ]
  localStorage.setItem(EMP_KEY, JSON.stringify(seed))
}

const readEmployees = () => {
  const raw = localStorage.getItem(EMP_KEY)
  return raw ? JSON.parse(raw) : []
}

const writeEmployees = (list) => {
  localStorage.setItem(EMP_KEY, JSON.stringify(list))
}

export function EmployeeProvider({ children }) {
  const [employees, setEmployees] = useState([])

  useEffect(() => {
    seedEmployees()
    setEmployees(readEmployees())
  }, [])

  const addEmployee = (employee) => {
    // Always read latest from storage so we never lose data if state is still loading
    const current = readEmployees()
    const record = {
      id: `e-${Date.now()}`,
      phone: '',
      ...employee,
    }
    const updated = [...current, record]
    setEmployees(updated)
    writeEmployees(updated)
    return record
  }

  const updateEmployee = (id, changes) => {
    const current = readEmployees()
    const updated = current.map((emp) => (emp.id === id ? { ...emp, ...changes } : emp))
    setEmployees(updated)
    writeEmployees(updated)
  }

  const deleteEmployee = (id) => {
    const current = readEmployees()
    const updated = current.filter((emp) => emp.id !== id)
    setEmployees(updated)
    writeEmployees(updated)
  }

  return (
    <EmployeeContext.Provider value={{ employees, addEmployee, updateEmployee, deleteEmployee }}>
      {children}
    </EmployeeContext.Provider>
  )
}

export const useEmployees = () => useContext(EmployeeContext)
