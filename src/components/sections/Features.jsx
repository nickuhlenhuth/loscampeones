import './Features.css'

const features = [
  {
    icon: 'contract',
    title: 'No Contracts',
    description:
      'No long-term commitments. Join month-to-month and cancel anytime. We earn your membership every day.',
  },
  {
    icon: 'fees',
    title: 'No Hidden Fees',
    description:
      'What you see is what you pay. No enrollment fees, no maintenance fees, no surprises.',
  },
  {
    icon: 'equipment',
    title: 'Best Equipment',
    description:
      'Premium strength and cardio equipment from top brands. We invest in the best so you can train like a champion.',
  },
  {
    icon: 'calendar',
    title: 'Open 365 Days',
    description:
      "We're open every single day of the year, including holidays. Your fitness doesn't take days off, neither do we.",
  },
  {
    icon: 'local',
    title: 'Locally Owned',
    description:
      "Not a chain. We're Austin locals who care about our community and our members.",
  },
  {
    icon: 'trainers',
    title: 'Trainer Friendly',
    description:
      'Bring your own trainer or find one of our 40+ certified personal trainers to help you reach your goals.',
  },
]

const iconPaths = {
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
  equipment: (
    <>
      <rect x="2" y="7" width="20" height="10" rx="2" strokeWidth="2" />
      <line x1="6" y1="7" x2="6" y2="17" strokeWidth="2" strokeLinecap="round" />
      <line x1="18" y1="7" x2="18" y2="17" strokeWidth="2" strokeLinecap="round" />
      <line x1="2" y1="12" x2="22" y2="12" strokeWidth="2" strokeLinecap="round" />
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
  local: (
    <>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeWidth="2" />
      <circle cx="12" cy="10" r="3" strokeWidth="2" />
    </>
  ),
  trainers: (
    <>
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="9" cy="7" r="4" strokeWidth="2" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
}

function Features() {
  return (
    <section className="features section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Why Los Campeones?</h2>
          <p className="section-subtitle">
            We do things differently. No gimmicks, no hassles - just a great gym
            experience.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  {iconPaths[feature.icon]}
                </svg>
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
