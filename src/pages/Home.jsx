import Hero from '../components/sections/Hero'
import LocationCards from '../components/sections/LocationCards'
import Features from '../components/sections/Features'
import CTASection from '../components/sections/CTASection'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <Hero
        title="Austin's Best Gym"
        subtitle="3 locations, premium equipment, no contracts. Join the Los Campeones family and train like a champion."
        ctaText="Join Now"
        secondaryCtaText="View Locations"
        secondaryCtaLink="/locations"
        backgroundImage="/images/hero/legacy.jpg"
      />

      <LocationCards />

      <Features />

      <section className="home-legacy section">
        <div className="container">
          <div className="legacy-content">
            <div className="legacy-text">
              <h2 className="section-title">30+ Years of Excellence</h2>
              <p>
                Los Campeones has been a cornerstone of the Austin fitness
                community for over three decades. What started as a passion for
                bodybuilding and powerlifting has grown into a family of three
                world-class gyms serving Austin and Round Rock.
              </p>
              <p>
                We believe everyone deserves access to premium equipment and a
                welcoming environment. Whether you're a seasoned competitor or
                just starting your fitness journey, you'll find your home at Los
                Campeones.
              </p>
              <div className="legacy-stats">
                <div className="legacy-stat">
                  <span className="legacy-stat-number">65,000+</span>
                  <span className="legacy-stat-label">Total Sq Ft</span>
                </div>
                <div className="legacy-stat">
                  <span className="legacy-stat-number">40+</span>
                  <span className="legacy-stat-label">Trainers</span>
                </div>
                <div className="legacy-stat">
                  <span className="legacy-stat-number">365</span>
                  <span className="legacy-stat-label">Days Open</span>
                </div>
              </div>
            </div>
            <div className="legacy-image">
              <img
                src="/images/hero/legacy.jpg"
                alt="Los Campeones Gym"
              />
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Start Your Fitness Journey Today"
        subtitle="No contracts, no hidden fees. Just great equipment and a welcoming community."
        secondaryCtaText="View Memberships"
        secondaryCtaLink="/memberships"
      />
    </div>
  )
}

export default Home
