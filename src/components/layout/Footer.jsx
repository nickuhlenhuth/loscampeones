import { Link } from 'react-router-dom'
import { locations, hours } from '../../data/locations'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-main container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img src="/images/logo/logo.png" alt="Los Campeones Gym" />
          </Link>
          <p className="footer-tagline">
            Austin's premier gym with 3 locations. No contracts, no hassles,
            just great equipment and a welcoming environment.
          </p>
          <div className="footer-hours">
            <h4>Hours</h4>
            <p>Weekdays: {hours.weekdays}</p>
            <p>Weekends: {hours.weekends}</p>
            <p className="footer-hours-note">{hours.note}</p>
          </div>
        </div>

        <div className="footer-links">
          <div className="footer-column">
            <h4>Locations</h4>
            <ul>
              {locations.map((loc) => (
                <li key={loc.id}>
                  <Link to={`/locations/${loc.slug}`}>{loc.name}</Link>
                </li>
              ))}
              <li>
                <Link to="/locations">All Locations</Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Gym</h4>
            <ul>
              <li><Link to="/memberships">Memberships</Link></li>
              <li><Link to="/classes">Classes</Link></li>
              <li><Link to="/trainers">Trainers</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/gallery">Photo Gallery</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li>
                <a
                  href="https://loscampeonesaustin.shop/collections/all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Shop
                </a>
              </li>
              <li>
                <a href="mailto:BestGym612@Gmail.com">
                  Franchise Inquiries
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Members</h4>
            <ul>
              <li>
                <a
                  href="https://loscampeonesaustin.thememberspot.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Member Login
                </a>
              </li>
              <li>
                <a
                  href="https://loscampeonesaustin.thememberspot.com/signin"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Now
                </a>
              </li>
              <li>
                <a
                  href="https://phasecoaching.fillout.com/mobility-lab"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Class Registration
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p>&copy; {currentYear} Los Campeones Gym. All rights reserved.</p>
          <p>Locally owned and operated in Austin, TX</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
