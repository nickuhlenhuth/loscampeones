import { Link } from 'react-router-dom'
import { locations, hours } from '../data/locations'
import Button from '../components/ui/Button'
import './Locations.css'

function Locations() {
  return (
    <div className="locations-page">
      <section className="locations-hero">
        <div className="container">
          <h1>Our Locations</h1>
          <p>
            Three premier gyms across Austin and Round Rock. All locations
            feature premium equipment, full amenities, and a welcoming
            environment.
          </p>
        </div>
      </section>

      <section className="locations-list section">
        <div className="container">
          {locations.map((location, index) => (
            <div
              key={location.id}
              className={`location-row ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="location-image">
                <img src={location.image} alt={location.name} />
              </div>
              <div className="location-info">
                <h2>{location.name}</h2>
                <div className="location-address">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <div>
                    <p>{location.address}</p>
                    <p>
                      {location.city}, {location.state} {location.zip}
                    </p>
                  </div>
                </div>
                <div className="location-details">
                  <div className="location-detail">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span>{location.phone}</span>
                  </div>
                  <div className="location-detail">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    </svg>
                    <span>{location.squareFeet} sq ft</span>
                  </div>
                </div>
                <ul className="location-features">
                  {location.features.slice(0, 4).map((feature, i) => (
                    <li key={i}>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="location-actions">
                  <Button to={`/locations/${location.slug}`}>
                    View Details
                  </Button>
                  <Button
                    href={location.signupUrl}
                    external
                    variant="outline-primary"
                  >
                    Join This Location
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="locations-hours section">
        <div className="container">
          <div className="hours-card">
            <h2>Hours of Operation</h2>
            <p className="hours-note">{hours.note}</p>
            <div className="hours-grid">
              <div className="hours-item">
                <span className="hours-label">Monday - Friday</span>
                <span className="hours-value">{hours.weekdays}</span>
              </div>
              <div className="hours-item">
                <span className="hours-label">Saturday - Sunday</span>
                <span className="hours-value">{hours.weekends}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Locations
