import { Link } from 'react-router-dom'
import './Card.css'

function Card({ children, to, href, external, className = '', ...props }) {
  const classNames = ['card', className].filter(Boolean).join(' ')

  if (to) {
    return (
      <Link to={to} className={`${classNames} card-link`} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a
        href={href}
        className={`${classNames} card-link`}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {children}
      </a>
    )
  }

  return (
    <div className={classNames} {...props}>
      {children}
    </div>
  )
}

function CardImage({ src, alt, aspectRatio = '16/9' }) {
  return (
    <div className="card-image" style={{ aspectRatio }}>
      <img src={src} alt={alt} />
    </div>
  )
}

function CardContent({ children, className = '' }) {
  return (
    <div className={`card-content ${className}`}>
      {children}
    </div>
  )
}

function CardTitle({ children, as: Tag = 'h3', className = '' }) {
  return <Tag className={`card-title ${className}`}>{children}</Tag>
}

function CardDescription({ children, className = '' }) {
  return <p className={`card-description ${className}`}>{children}</p>
}

function CardMeta({ children, className = '' }) {
  return <div className={`card-meta ${className}`}>{children}</div>
}

Card.Image = CardImage
Card.Content = CardContent
Card.Title = CardTitle
Card.Description = CardDescription
Card.Meta = CardMeta

export default Card
