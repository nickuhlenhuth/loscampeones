import Button from '../ui/Button'
import './Hero.css'

function Hero({
  title,
  subtitle,
  ctaText = 'Join Now',
  ctaLink = 'https://loscampeonesaustin.thememberspot.com/signin',
  secondaryCtaText,
  secondaryCtaLink,
  backgroundImage = '/images/hero/hero-main.jpg',
  overlay = true,
}) {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {overlay && <div className="hero-overlay" />}
      <div className="hero-content container">
        <h1 className="hero-title">{title}</h1>
        {subtitle && <p className="hero-subtitle">{subtitle}</p>}
        <div className="hero-actions">
          <Button href={ctaLink} external size="lg">
            {ctaText}
          </Button>
          {secondaryCtaText && secondaryCtaLink && (
            <Button
              to={secondaryCtaLink}
              variant="white"
              size="lg"
            >
              {secondaryCtaText}
            </Button>
          )}
        </div>
      </div>
    </section>
  )
}

export default Hero
