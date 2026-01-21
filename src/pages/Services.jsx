import { services } from '../data/services'
import Button from '../components/ui/Button'
import './Services.css'

function Services() {
  return (
    <div className="services-page">
      <section className="services-hero">
        <div className="container">
          <h1>Services</h1>
          <p>
            Beyond world-class equipment, we offer specialized services to help
            you recover, prevent injuries, and perform at your best.
          </p>
        </div>
      </section>

      <section className="services-list section">
        <div className="container">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`service-card ${index % 2 === 1 ? 'reverse' : ''}`}
            >
              <div className="service-image">
                <img src={service.image} alt={service.name} />
              </div>
              <div className="service-content">
                <div className="service-location">{service.location}</div>
                <h2>{service.name}</h2>
                {service.provider && (
                  <p className="service-provider">
                    {service.provider}
                    {service.experience && ` • ${service.experience} experience`}
                  </p>
                )}
                <p className="service-description">{service.description}</p>

                <div className="service-offerings">
                  <h3>Services Offered</h3>
                  <div className="offerings-grid">
                    {service.services.map((offering, i) => (
                      <div key={i} className="offering-item">
                        <div className="offering-header">
                          <span className="offering-name">{offering.name}</span>
                          <span className="offering-duration">
                            {offering.duration}
                          </span>
                        </div>
                        <p className="offering-description">
                          {offering.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="service-benefits">
                  <h3>Benefits</h3>
                  <ul>
                    {service.benefits.map((benefit, i) => (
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
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-contact">
                  {service.contact.email && (
                    <Button href={`mailto:${service.contact.email}`}>
                      Email to Book
                    </Button>
                  )}
                  {service.contact.website && (
                    <Button
                      href={service.contact.website}
                      external
                      variant="outline"
                    >
                      Visit Website
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta section">
        <div className="container">
          <div className="services-cta-content">
            <h2>Interested in Offering Services at Los Campeones?</h2>
            <p>
              We're always looking for qualified professionals to serve our
              members. If you offer fitness-related services and would like to
              work with us, get in touch.
            </p>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Services
