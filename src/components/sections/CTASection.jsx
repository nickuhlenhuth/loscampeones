import Button from '../ui/Button'
import './CTASection.css'

function CTASection({
  title = 'Ready to Start Your Journey?',
  subtitle = 'Join Los Campeones today. No contracts, no hassles - just great training.',
  ctaText = 'Join Now',
  ctaLink = 'https://loscampeonesaustin.thememberspot.com/signin',
  secondaryCtaText,
  secondaryCtaLink,
  variant = 'dark',
}) {
  return (
    <section className={`cta-section cta-${variant}`}>
      <div className="container cta-content">
        <h2 className="cta-title">{title}</h2>
        <p className="cta-subtitle">{subtitle}</p>
        <div className="cta-actions">
          <Button
            href={ctaLink}
            external
            size="lg"
            variant={variant === 'dark' ? 'white' : 'primary'}
          >
            {ctaText}
          </Button>
          {secondaryCtaText && secondaryCtaLink && (
            <Button
              to={secondaryCtaLink}
              size="lg"
              variant={variant === 'dark' ? 'outline' : 'outline'}
              className={variant === 'dark' ? 'cta-secondary-dark' : ''}
            >
              {secondaryCtaText}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

export default CTASection
