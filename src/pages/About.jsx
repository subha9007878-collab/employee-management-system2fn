import React from 'react'

export default function About() {
  return (
    <div className="page-wrapper">
      <div className="page-header">
        <span className="eyebrow">About Us</span>
        <h1>Employee Management System</h1>
        <p className="page-subtitle">
          A modern platform built to simplify employee management for organizations of all sizes.
        </p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <h2>Our Mission</h2>
          <p>
            We built this system to make employee management simple, secure, and beautiful.
            Our goal is to help companies manage their workforce efficiently while giving
            employees easy access to their personal information.
          </p>
        </div>

        <div className="about-section">
          <h2>What We Offer</h2>
          <p>
            Administrators can easily add, edit, and manage all employee records from a clean dashboard.
            Employees can securely log in and view only their own personal details — keeping data private and organized.
          </p>
        </div>

        <div className="about-section">
          <h2>Why Choose Us</h2>
          <ul className="about-list">
            <li>Clean and modern user interface</li>
            <li>Role-based access (Admin & Employee)</li>
            <li>Secure login and personal data protection</li>
            <li>Easy employee record management</li>
            <li>Fully responsive design</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Our Vision</h2>
          <p>
            We aim to provide a seamless digital experience that reduces paperwork,
            improves transparency, and helps organizations focus on what matters most — their people.
          </p>
        </div>
      </div>
    </div>
  )
}