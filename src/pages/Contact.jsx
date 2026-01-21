import { useState } from 'react'
import { locations, hours } from '../data/locations'
import Button from '../components/ui/Button'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In a real app, this would send the form data to a server
    console.log('Form submitted:', formData)
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>
            Have questions? We're here to help. Reach out to us through any of
            the channels below.
          </p>
        </div>
      </section>

      <section className="contact-main section">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-form-section">
              <h2>Send Us a Message</h2>
              {submitted ? (
                <div className="form-success">
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                  <h3>Message Sent!</h3>
                  <p>
                    Thank you for reaching out. We'll get back to you as soon as
                    possible.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="location">Preferred Location</label>
                      <select
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                      >
                        <option value="">Select a location</option>
                        {locations.map((loc) => (
                          <option key={loc.id} value={loc.id}>
                            {loc.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject *</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="membership">Membership Inquiry</option>
                      <option value="classes">Classes & Programs</option>
                      <option value="trainers">Personal Training</option>
                      <option value="services">Services</option>
                      <option value="franchise">Franchise Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <Button type="submit" size="lg">
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            <div className="contact-info-section">
              <div className="contact-info-card">
                <h3>Hours</h3>
                <p className="hours-note">{hours.note}</p>
                <div className="hours-list">
                  <div className="hours-row">
                    <span>Mon - Fri</span>
                    <span>{hours.weekdays}</span>
                  </div>
                  <div className="hours-row">
                    <span>Sat - Sun</span>
                    <span>{hours.weekends}</span>
                  </div>
                </div>
              </div>

              <div className="contact-info-card">
                <h3>Locations</h3>
                {locations.map((location) => (
                  <div key={location.id} className="location-contact">
                    <h4>{location.name}</h4>
                    <p>
                      {location.address}
                      <br />
                      {location.city}, {location.state} {location.zip}
                    </p>
                    <p className="phone">{location.phone}</p>
                  </div>
                ))}
              </div>

              <div className="contact-info-card">
                <h3>Other Inquiries</h3>
                <div className="inquiry-item">
                  <h4>Franchise Opportunities</h4>
                  <a href="mailto:BestGym612@Gmail.com">BestGym612@Gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
