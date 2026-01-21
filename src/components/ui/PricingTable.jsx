import Button from './Button'
import './PricingTable.css'

function PricingTable({ plans, signupUrl }) {
  return (
    <div className="pricing-table">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
        >
          {plan.popular && (
            <div className="pricing-badge">Most Popular</div>
          )}
          <div className="pricing-header">
            <h3 className="pricing-name">{plan.name}</h3>
            <div className="pricing-price">
              <span className="pricing-amount">${plan.price}</span>
              {plan.period && (
                <span className="pricing-period">/{plan.period}</span>
              )}
            </div>
            {plan.savings && (
              <div className="pricing-savings">Save ${plan.savings}</div>
            )}
            <p className="pricing-description">{plan.description}</p>
          </div>
          <ul className="pricing-features">
            {plan.features.map((feature, index) => (
              <li key={index}>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {feature}
              </li>
            ))}
          </ul>
          <Button
            href={signupUrl}
            external
            variant={plan.popular ? 'primary' : 'outline'}
            fullWidth
          >
            Get Started
          </Button>
        </div>
      ))}
    </div>
  )
}

export default PricingTable
