import { useParams, Link } from 'react-router-dom'
import { getLocationBySlug } from '../data/locations'
import { getTrainersByLocation } from '../data/trainers'
import TrainerCard from '../components/ui/TrainerCard'
import Button from '../components/ui/Button'
import './TrainersLocation.css'

function TrainersLocation() {
  const { slug } = useParams()
  const location = getLocationBySlug(slug)
  const trainers = getTrainersByLocation(slug)

  if (!location) {
    return (
      <div className="trainers-not-found container section">
        <h1>Location Not Found</h1>
        <p>The location you're looking for doesn't exist.</p>
        <Button to="/trainers">View All Trainers</Button>
      </div>
    )
  }

  return (
    <div className="trainers-location-page">
      <section className="trainers-location-hero">
        <div className="container">
          <Link to="/trainers" className="back-link">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
            All Trainers
          </Link>
          <h1>Trainers at {location.name}</h1>
          <p>
            Meet our {trainers.length} certified personal trainers at the{' '}
            {location.name} location.
          </p>
        </div>
      </section>

      <section className="trainers-location-list section">
        <div className="container">
          {trainers.length > 0 ? (
            <div className="trainers-grid">
              {trainers.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          ) : (
            <div className="no-trainers">
              <p>No trainers listed at this location yet.</p>
              <Button to="/contact">Contact Us for Trainer Information</Button>
            </div>
          )}
        </div>
      </section>

      <section className="trainers-location-cta section">
        <div className="container">
          <div className="cta-card">
            <h2>Ready to Start Training?</h2>
            <p>
              Visit our {location.name} location to meet our trainers in person
              and find the right fit for your fitness goals.
            </p>
            <div className="cta-actions">
              <Button to={`/locations/${slug}`}>View Location Details</Button>
              <Button href={location.signupUrl} external variant="outline-primary">
                Join {location.name}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default TrainersLocation
