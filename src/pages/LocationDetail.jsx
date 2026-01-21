import { useParams, Link } from 'react-router-dom'
import { getLocationBySlug, hours } from '../data/locations'
import { getTrainersByLocation } from '../data/trainers'
import Button from '../components/ui/Button'
import EquipmentList from '../components/ui/EquipmentList'
import TrainerCard from '../components/ui/TrainerCard'
import Gallery from '../components/ui/Gallery'
import CTASection from '../components/sections/CTASection'
import './LocationDetail.css'

function LocationDetail() {
  const { slug } = useParams()
  const location = getLocationBySlug(slug)
  const trainers = getTrainersByLocation(slug)

  if (!location) {
    return (
      <div className="location-not-found container section">
        <h1>Location Not Found</h1>
        <p>The location you're looking for doesn't exist.</p>
        <Button to="/locations">View All Locations</Button>
      </div>
    )
  }

  const galleryImages = location.galleryImages.map((src, index) => ({
    src,
    alt: `${location.name} gym photo ${index + 1}`,
  }))

  return (
    <div className="location-detail">
      <section className="location-hero">
        <img
          src={location.image}
          alt={location.name}
          className="location-hero-image"
        />
        <div className="location-hero-overlay" />
        <div className="location-hero-content container">
          <Link to="/locations" className="location-back">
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
            All Locations
          </Link>
          <h1>{location.name}</h1>
          <p className="location-hero-address">
            {location.address}, {location.city}, {location.state} {location.zip}
          </p>
          <div className="location-hero-meta">
            <span>
              <svg
                width="18"
                height="18"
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
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {location.phone}
            </span>
          </div>
          <div className="location-hero-actions">
            <Button href={location.signupUrl} external size="lg">
              Join This Location
            </Button>
            <Button
              href={location.mapUrl}
              external
              variant="white"
              size="lg"
            >
              Get Directions
            </Button>
          </div>
        </div>
      </section>

      <section className="location-info-section section">
        <div className="container">
          <div className="location-info-grid">
            <div className="location-features-card">
              <h2>Amenities</h2>
              <ul>
                {location.features.map((feature, index) => (
                  <li key={index}>
                    <svg
                      width="20"
                      height="20"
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
            </div>

            <div className="location-hours-card">
              <h2>Hours</h2>
              <p className="hours-note">{hours.note}</p>
              <div className="hours-list">
                <div className="hours-row">
                  <span>Monday - Friday</span>
                  <span>{hours.weekdays}</span>
                </div>
                <div className="hours-row">
                  <span>Saturday - Sunday</span>
                  <span>{hours.weekends}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="location-equipment section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Equipment</h2>
            <p className="section-subtitle">
              Our {location.name} location features top-of-the-line equipment
              for every type of training.
            </p>
          </div>
          <EquipmentList equipment={location.equipment} />
        </div>
      </section>

      {galleryImages.length > 0 && (
        <section className="location-gallery section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Photo Gallery</h2>
            </div>
            <Gallery images={galleryImages} columns={3} />
          </div>
        </section>
      )}

      {trainers.length > 0 && (
        <section className="location-trainers section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Personal Trainers</h2>
              <p className="section-subtitle">
                Meet our certified trainers at the {location.name} location.
              </p>
            </div>
            <div className="trainers-grid">
              {trainers.slice(0, 4).map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
            {trainers.length > 4 && (
              <div className="trainers-cta">
                <Button to={`/trainers/${slug}`} variant="outline">
                  View All Trainers at {location.name}
                </Button>
              </div>
            )}
          </div>
        </section>
      )}

      <CTASection
        title={`Join ${location.name} Today`}
        subtitle="No contracts, no hidden fees. Start your fitness journey with us."
        ctaLink={location.signupUrl}
        secondaryCtaText="View Memberships"
        secondaryCtaLink="/memberships"
      />
    </div>
  )
}

export default LocationDetail
