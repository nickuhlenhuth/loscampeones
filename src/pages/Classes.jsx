import { classes } from '../data/classes'
import Button from '../components/ui/Button'
import './Classes.css'

function Classes() {
  return (
    <div className="classes-page">
      <section className="classes-hero">
        <div className="container">
          <h1>Classes & Programs</h1>
          <p>
            Take your training to the next level with our specialized classes
            and programs led by expert coaches.
          </p>
        </div>
      </section>

      <section className="classes-list section">
        <div className="container">
          {classes.map((cls, index) => (
            <div
              key={cls.id}
              className={`class-card ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="class-image">
                <img src={cls.image} alt={cls.name} />
              </div>
              <div className="class-content">
                <div className="class-location">{cls.location}</div>
                <h2>{cls.name}</h2>
                <p className="class-description">{cls.description}</p>

                <div className="class-pricing">
                  <div className="class-price">
                    <span className="price-amount">${cls.price}</span>
                    <span className="price-label">{cls.priceLabel}</span>
                  </div>
                  {cls.packagePrice && (
                    <div className="class-price package">
                      <span className="price-amount">${cls.packagePrice}</span>
                      <span className="price-label">{cls.packageLabel}</span>
                    </div>
                  )}
                </div>

                <div className="class-schedule">
                  <h4>Schedule</h4>
                  <div className="schedule-items">
                    {cls.schedule.map((item, i) => (
                      <div key={i} className="schedule-item">
                        <span className="schedule-day">{item.day}</span>
                        <span className="schedule-time">{item.time}</span>
                      </div>
                    ))}
                  </div>
                  {cls.capacity && (
                    <p className="class-capacity">
                      Limited to {cls.capacity} participants per session
                    </p>
                  )}
                  {cls.duration && (
                    <p className="class-duration">
                      Program duration: {cls.duration}
                    </p>
                  )}
                </div>

                <div className="class-features">
                  <h4>What's Included</h4>
                  <ul>
                    {cls.features.map((feature, i) => (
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
                </div>

                <Button href={cls.registrationUrl} external size="lg">
                  Register Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="classes-info section">
        <div className="container">
          <div className="info-card">
            <h2>Class Policies</h2>
            <div className="info-grid">
              <div className="info-item">
                <h4>Registration</h4>
                <p>
                  All classes require advance registration. Drop-ins are welcome
                  if space is available.
                </p>
              </div>
              <div className="info-item">
                <h4>Cancellation</h4>
                <p>
                  Please cancel at least 24 hours in advance to avoid being
                  charged for the session.
                </p>
              </div>
              <div className="info-item">
                <h4>What to Bring</h4>
                <p>
                  Workout clothes, indoor athletic shoes, water bottle, and a
                  towel.
                </p>
              </div>
              <div className="info-item">
                <h4>Membership</h4>
                <p>
                  Class fees are separate from gym membership. Non-members are
                  welcome to participate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Classes
