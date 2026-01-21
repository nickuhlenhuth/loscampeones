import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import MobileNav from './MobileNav'
import './Header.css'

const navLinks = [
  { to: '/locations', label: 'Locations' },
  { to: '/memberships', label: 'Memberships' },
  { to: '/classes', label: 'Classes' },
  { to: '/trainers', label: 'Trainers' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

const externalLinks = [
  { href: 'https://loscampeonesaustin.shop/collections/all', label: 'Shop' },
  { href: 'https://loscampeonesaustin.thememberspot.com/signin', label: 'Member Login' },
]

function Header() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <header className="header">
      <div className="header-container container">
        <Link to="/" className="header-logo">
          <img src="/images/logo/mainlogo.png" alt="Los Campeones Gym" />
        </Link>

        <nav className="header-nav">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `header-nav-link ${isActive ? 'active' : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          {externalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="header-external-link"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://loscampeonesaustin.thememberspot.com/signin"
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            Join Now
          </a>
        </div>

        <button
          className="header-menu-btn"
          onClick={() => setMobileNavOpen(true)}
          aria-label="Open menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>

      <MobileNav
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        navLinks={navLinks}
        externalLinks={externalLinks}
      />
    </header>
  )
}

export default Header
