import { memberships, membershipBenefits, signupUrl } from '../data/memberships'
import PricingTable from '../components/ui/PricingTable'
import Button from '../components/ui/Button'
import './Memberships.css'

function Memberships() {
  const mainPlans = memberships.filter(
    (plan) =>
      !plan.id.includes('couples') &&
      !plan.id.includes('day') &&
      !plan.id.includes('week')
  )
  const passPlans = memberships.filter(
    (plan) => plan.id.includes('day') || plan.id.includes('week')
  )
  const couplesPlans = memberships.filter((plan) => plan.id.includes('couples'))

  const benefitIcons = {
    contract: (
      <path
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
    fees: (
      <>
        <line x1="12" y1="1" x2="12" y2="23" strokeWidth="2" strokeLinecap="round" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
    locations: (
      <>
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2" />
        <circle cx="12" cy="10" r="3" strokeWidth="2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" />
        <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" />
        <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" />
        <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" />
      </>
    ),
  }

  return (
    <div className="memberships-page">
      <section className="memberships-hero">
        <div className="container">
          <h1>Membership Plans</h1>
          <p>
            No contracts, no hidden fees, no hassles. Choose the plan that works
            best for you and start training today.
          </p>
        </div>
      </section>

      <section className="memberships-benefits section">
        <div className="container">
          <div className="benefits-grid">
            {membershipBenefits.map((benefit, index) => (
              <div key={index} className="benefit-card">
                <div className="benefit-icon">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    {benefitIcons[benefit.icon]}
                  </svg>
                </div>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="memberships-plans section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Monthly & Prepaid Plans</h2>
            <p className="section-subtitle">
              All memberships include access to all 3 locations.
            </p>
          </div>
          <PricingTable plans={mainPlans} signupUrl={signupUrl} />
        </div>
      </section>

      <section className="memberships-passes section">
        <div className="container">
          <div className="passes-grid">
            <div className="passes-info">
              <h2>Short-Term Passes</h2>
              <p>
                Visiting Austin or just want to try us out? Our day and week
                passes give you full access to experience everything Los
                Campeones has to offer.
              </p>
              <ul>
                {passPlans.map((plan) => (
                  <li key={plan.id}>
                    <span className="pass-name">{plan.name}</span>
                    <span className="pass-price">${plan.price}</span>
                  </li>
                ))}
              </ul>
              <Button href={signupUrl} external>
                Get a Day Pass
              </Button>
            </div>
            <div className="passes-info">
              <h2>Couples Add-on</h2>
              <p>
                Train together and save! Add your partner to your membership at
                a discounted rate.
              </p>
              <ul>
                {couplesPlans.map((plan) => (
                  <li key={plan.id}>
                    <span className="pass-name">{plan.name}</span>
                    <span className="pass-price">
                      ${plan.price}/{plan.period}
                    </span>
                  </li>
                ))}
              </ul>
              <Button href={signupUrl} external>
                Add a Partner
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="memberships-faq section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Are there any signup or enrollment fees?</h3>
              <p>
                No! What you see is what you pay. We don't believe in hidden
                fees or surprise charges.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can I use my membership at all locations?</h3>
              <p>
                Yes! Your membership gives you access to all 3 Los Campeones
                locations in Austin and Round Rock.
              </p>
            </div>
            <div className="faq-item">
              <h3>How do I cancel my membership?</h3>
              <p>
                Simply contact us or visit any location. No lengthy processes or
                hidden cancellation fees.
              </p>
            </div>
            <div className="faq-item">
              <h3>Can I bring my own personal trainer?</h3>
              <p>
                Absolutely! We're private trainer friendly. Just make sure they
                follow our gym policies.
              </p>
            </div>
            <div className="faq-item">
              <h3>Do you offer student or military discounts?</h3>
              <p>
                Contact us directly to learn about any special rates or
                promotions we may have available.
              </p>
            </div>
            <div className="faq-item">
              <h3>What's included in the membership?</h3>
              <p>
                Full access to all equipment, locker rooms, free day lockers,
                towel service, and WiFi.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Memberships
