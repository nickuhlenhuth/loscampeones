import { Link } from 'react-router-dom'
import { locations } from '../../data/locations'
import Card from '../ui/Card'
import Button from '../ui/Button'
import './LocationCards.css'

function LocationCards() {
  return (
    <section className="location-cards section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">3 Locations Across Austin</h2>
          <p className="section-subtitle">
            Find your nearest Los Campeones gym. All locations feature premium
            equipment, full amenities, and welcoming environments.
          </p>
        </div>

        <div className="locations-grid">
          {locations.map((location) => (
            <Card key={location.id} to={`/locations/${location.slug}`}>
              <Card.Image
                src={location.image}
                alt={location.name}
                aspectRatio="16/10"
              />
              <Card.Content>
                <Card.Title>{location.name}</Card.Title>
                <Card.Description>
                  {location.address}
                  <br />
                  {location.city}, {location.state} {location.zip}
                </Card.Description>
                <Card.Meta>
                  <span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    </svg>
                    {location.squareFeet} sq ft
                  </span>
                  <span>
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    {location.phone}
                  </span>
                </Card.Meta>
              </Card.Content>
            </Card>
          ))}
        </div>

        <div className="locations-cta">
          <Button to="/locations" variant="outline" size="lg">
            View All Locations
          </Button>
        </div>
      </div>
    </section>
  )
}

export default LocationCards
