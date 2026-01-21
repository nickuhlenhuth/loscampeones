import { useState } from 'react'
import { locations } from '../data/locations'
import GalleryComponent from '../components/ui/Gallery'
import './Gallery.css'

// Generate gallery images for demo
const generateGalleryImages = () => {
  const allImages = []

  locations.forEach((location) => {
    // Add main image
    allImages.push({
      src: location.image,
      alt: `${location.name} main view`,
      location: location.id,
    })

    // Add gallery images
    location.galleryImages.forEach((src, index) => {
      allImages.push({
        src,
        alt: `${location.name} photo ${index + 1}`,
        location: location.id,
      })
    })
  })

  return allImages
}

function Gallery() {
  const [filter, setFilter] = useState('all')
  const allImages = generateGalleryImages()

  const filteredImages = filter === 'all'
    ? allImages
    : allImages.filter((img) => img.location === filter)

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="container">
          <h1>Photo Gallery</h1>
          <p>
            Take a virtual tour of our facilities. See the equipment, amenities,
            and atmosphere that make Los Campeones Austin's best gym.
          </p>
        </div>
      </section>

      <section className="gallery-main section">
        <div className="container">
          <div className="gallery-filters">
            <button
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All Locations
            </button>
            {locations.map((location) => (
              <button
                key={location.id}
                className={`filter-btn ${filter === location.id ? 'active' : ''}`}
                onClick={() => setFilter(location.id)}
              >
                {location.shortName}
              </button>
            ))}
          </div>

          <div className="gallery-count">
            Showing {filteredImages.length} photos
            {filter !== 'all' && ` from ${locations.find(l => l.id === filter)?.name}`}
          </div>

          <GalleryComponent images={filteredImages} columns={4} />
        </div>
      </section>

      <section className="gallery-cta section">
        <div className="container">
          <div className="cta-content">
            <h2>See It In Person</h2>
            <p>
              Photos can only show so much. Visit one of our locations and
              experience the Los Campeones difference for yourself.
            </p>
            <div className="cta-buttons">
              <a
                href="https://loscampeonesaustin.thememberspot.com/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Get a Day Pass
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Gallery
