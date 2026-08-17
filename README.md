# Employee Management System

A clean React + Vite app with role-based access and a blue/white design system.

- **Admin** → full employee CRUD (add, edit, delete, search)
- **Employee** → only their own personal profile card (matched by `userId` or email)

## Setup

```bash
cd employee-management-system
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Demo accounts

- **Admin:** `admin` / `admin123` (seeded automatically)
- **Employee:** click **Register** on the employee login screen.  
  On register a personal employee record is created and linked to you. You will only see **your** details — never the full company list.

## How personal matching works

1. When an employee registers, the app creates both a user account and a linked employee record (`userId` is stored on the employee).
2. On the Employee Dashboard the app finds the record that belongs to the logged-in user (first by `userId`, then by email).
3. Only that one record is shown in a large centered card. Other employees are never displayed.

Admin can still see and edit every record (including ones created by registration).

## Features

- Role-based routing with protected pages
- Beautiful blue + white UI, gradient icons, soft shadows
- Centered elegant personal profile card for employees
- Phone field on employee records
- Data stored in browser `localStorage` (no backend required)

## Project structure

```
src/
  context/
    AuthContext.jsx       # login, register, session, roles
    EmployeeContext.jsx   # employee CRUD + localStorage
  components/
    ProtectedRoute.jsx    # role-based route guard
  pages/
    Dashboard.jsx         # Admin / Employee role select
    Login.jsx             # shared login
    Register.jsx          # register + auto-create personal employee record
    EmpCrud.jsx           # admin full CRUD
    EmployeeDashboard.jsx # personal profile card only
  App.jsx
  main.jsx
  styles.css              # blue/white design system
```
