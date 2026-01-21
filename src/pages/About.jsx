import { locations } from '../data/locations'
import Button from '../components/ui/Button'
import './About.css'

function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="container">
          <h1>About Los Campeones</h1>
          <p>
            More than just a gym. We're a community of champions dedicated to
            helping you become the best version of yourself.
          </p>
        </div>
      </section>

      <section className="about-story section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Los Campeones began over 30 years ago with a simple vision:
                create a gym where serious lifters could train on world-class
                equipment in a supportive, no-nonsense environment. What started
                as a passion project rooted in bodybuilding and powerlifting has
                grown into three premier fitness facilities serving the Austin
                and Round Rock communities.
              </p>
              <p>
                The name "Los Campeones" - The Champions - reflects our belief
                that everyone who walks through our doors has the potential to
                be a champion in their own right. Whether you're training for
                competition or just trying to be healthier, you'll find the
                equipment, environment, and community support you need.
              </p>
              <p>
                As a locally owned and operated business, we take pride in being
                part of the Austin fitness community. We're not a chain gym with
                corporate policies - we're fitness enthusiasts who understand
                what serious training requires.
              </p>
            </div>
            <div className="story-image">
              <img src="/images/about/founder.jpg" alt="Los Campeones Gym" />
            </div>
          </div>
        </div>
      </section>

      <section className="about-values section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">What We Believe</h2>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <h3>Quality Over Everything</h3>
              <p>
                We invest in the best equipment because you deserve the best
                tools. From competition-grade racks to specialty bars, every
                piece is selected for serious training.
              </p>
            </div>
            <div className="value-card">
              <h3>No Gimmicks</h3>
              <p>
                No contracts, no enrollment fees, no hidden charges. We believe
                in earning your membership every day with value, not locking you
                in with fine print.
              </p>
            </div>
            <div className="value-card">
              <h3>Community Matters</h3>
              <p>
                We foster a welcoming environment where everyone from beginners
                to competitive athletes can train together and support each
                other's goals.
              </p>
            </div>
            <div className="value-card">
              <h3>Always Open</h3>
              <p>
                Fitness doesn't take holidays, and neither do we. We're open 365
                days a year because your commitment deserves our commitment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="about-stats section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-number">30+</span>
              <span className="stat-label">Years of Excellence</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Locations</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">65,000+</span>
              <span className="stat-label">Square Feet Total</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">40+</span>
              <span className="stat-label">Personal Trainers</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">365</span>
              <span className="stat-label">Days Open Per Year</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">0</span>
              <span className="stat-label">Contracts Required</span>
            </div>
          </div>
        </div>
      </section>

      <section className="about-locations section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Our Locations</h2>
            <p className="section-subtitle">
              Each location offers the same commitment to quality with its own
              unique character.
            </p>
          </div>
          <div className="locations-grid">
            {locations.map((location) => (
              <div key={location.id} className="location-card">
                <div className="location-image">
                  <img src={location.image} alt={location.name} />
                </div>
                <div className="location-info">
                  <h3>{location.name}</h3>
                  <p className="location-size">{location.squareFeet} sq ft</p>
                  <p className="location-address">
                    {location.address}
                    <br />
                    {location.city}, {location.state} {location.zip}
                  </p>
                  <Button to={`/locations/${location.slug}`} variant="outline" size="sm">
                    Learn More
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about-franchise section">
        <div className="container">
          <div className="franchise-content">
            <h2>Franchise Opportunities</h2>
            <p>
              Interested in bringing Los Campeones to your community? We're
              selectively exploring franchise opportunities with the right
              partners who share our commitment to quality and community.
            </p>
            <Button href="mailto:BestGym612@Gmail.com">
              Inquire About Franchising
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
