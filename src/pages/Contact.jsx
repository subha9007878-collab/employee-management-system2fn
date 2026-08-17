import React from 'react'

export default function Contact() {
  return (
    <div className="screen center">
      <div className="card form-card" style={{ width: '500px', textAlign: 'left' }}>
        <span className="eyebrow">Contact Us</span>
        <h2>Get in Touch</h2>
        <p className="muted">Have questions? Reach out to us.</p>

        <div style={{ marginTop: '20px' }}>
          <p><strong>Email:</strong> support@ems.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> 123 IT Park, Kolkata, India</p>
        </div>
      </div>
    </div>
  )
}