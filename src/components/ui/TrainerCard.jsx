import { useState } from 'react'
import './TrainerCard.css'

function TrainerCard({ trainer }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="trainer-card">
      <div className="trainer-image">
        <img src={trainer.image} alt={trainer.name} />
      </div>
      <div className="trainer-content">
        <h3 className="trainer-name">{trainer.name}</h3>
        <p className="trainer-specialty">{trainer.specialty}</p>
        <div className="trainer-certifications">
          {trainer.certifications.map((cert, index) => (
            <span key={index} className="trainer-cert">
              {cert}
            </span>
          ))}
        </div>
        <p className={`trainer-bio ${expanded ? 'expanded' : ''}`}>
          {trainer.bio}
        </p>
        <button
          className="trainer-toggle"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      </div>
    </div>
  )
}

export default TrainerCard
