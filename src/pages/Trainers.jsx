import { Link } from 'react-router-dom'
import { locations } from '../data/locations'
import { trainers, getAllTrainers } from '../data/trainers'
import TrainerCard from '../components/ui/TrainerCard'
import Button from '../components/ui/Button'
import './Trainers.css'

function Trainers() {
  const allTrainers = getAllTrainers()
  const featuredTrainers = allTrainers.slice(0, 6)

  const locationData = [
    { key: 'north', name: 'Austin North', slug: 'austin-north', count: trainers.north.length },
    { key: 'south', name: 'Austin South', slug: 'austin-south', count: trainers.south.length },
    { key: 'round-rock', name: 'Round Rock', slug: 'round-rock', count: trainers['round-rock'].length },
  ]

  return (
    <div className="trainers-page">
      <section className="trainers-hero">
        <div className="container">
          <h1>Personal Trainers</h1>
          <p>
            Work with our certified personal trainers to reach your fitness
            goals faster. With 40+ trainers across all locations, find the
            perfect match for your needs.
          </p>
        </div>
      </section>

      <section className="trainers-locations section">
        <div className="container">
          <div className="locations-cards">
            {locationData.map((loc) => (
              <Link
                key={loc.key}
                to={`/trainers/${loc.slug}`}
                className="location-trainer-card"
              >
                <h3>{loc.name}</h3>
                <p>{loc.count} trainers available</p>
                <span className="view-link">
                  View Trainers
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="trainers-featured section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Featured Trainers</h2>
            <p className="section-subtitle">
              Meet some of our experienced trainers from across all locations.
            </p>
          </div>
          <div className="trainers-grid">
            {featuredTrainers.map((trainer) => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
        </div>
      </section>

      <section className="trainers-info section">
        <div className="container">
          <div className="info-content">
            <div className="info-text">
              <h2>Private Trainer Friendly</h2>
              <p>
                Already have a personal trainer? No problem! Los Campeones
                welcomes private trainers to work with their clients at our
                facilities. Just make sure they follow our gym policies and
                respect other members.
              </p>
              <p>
                Looking to become a trainer at Los Campeones? We're always
                interested in connecting with certified fitness professionals
                who share our commitment to helping members achieve their goals.
              </p>
              <Button to="/contact">Contact Us</Button>
            </div>
            <div className="info-image">
              <img src="/images/trainers/training-session.jpg" alt="Personal training session" />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Trainers
