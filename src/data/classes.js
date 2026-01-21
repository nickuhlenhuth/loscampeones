export const classes = [
  {
    id: 'hyrox',
    name: 'HYROX Training',
    location: 'Round Rock',
    price: 35,
    priceLabel: 'per class',
    description: 'Prepare for HYROX competitions with our specialized training program. Build the endurance, strength, and mental toughness needed to conquer the ultimate fitness race.',
    schedule: [
      { day: 'Monday', time: '6:00 PM' },
      { day: 'Wednesday', time: '6:00 PM' },
      { day: 'Saturday', time: '9:00 AM' },
    ],
    capacity: 12,
    features: [
      'Competition-style training',
      'All 8 HYROX workout stations',
      'Running conditioning',
      'Expert coaching',
      'Progress tracking',
    ],
    image: '/images/locations/round-rock/gym-2.jpg',
    registrationUrl: 'https://phasecoaching.fillout.com/mobility-lab',
  },
  {
    id: 'mobility-lab',
    name: 'Mobility Lab',
    location: 'Round Rock',
    price: 25,
    priceLabel: 'drop-in',
    packagePrice: 75,
    packageLabel: '4 sessions',
    description: 'Improve your flexibility, mobility, and movement quality. Perfect for recovery, injury prevention, and enhancing your lifting performance.',
    schedule: [
      { day: 'Saturday', time: '10:30 AM' },
    ],
    capacity: 15,
    features: [
      'Guided mobility work',
      'Soft tissue techniques',
      'Movement assessments',
      'Personalized recommendations',
      'Recovery-focused',
    ],
    image: '/images/locations/north/gym-1.jpg',
    registrationUrl: 'https://phasecoaching.fillout.com/mobility-lab',
  },
  {
    id: 'booty-building',
    name: 'Booty Building 101',
    location: 'Round Rock',
    price: 249,
    priceLabel: '6-week program',
    description: 'A comprehensive 6-week program focused on glute development. Learn proper form, progressive training techniques, and nutrition strategies for optimal results.',
    schedule: [
      { day: 'Tuesday', time: '7:00 PM' },
      { day: 'Thursday', time: '7:00 PM' },
    ],
    duration: '6 weeks',
    features: [
      'Progressive training program',
      'Form and technique coaching',
      'Nutrition guidance',
      'Small group setting',
      'Before/after assessments',
    ],
    image: '/images/locations/north/gym-3.jpg',
    registrationUrl: 'https://phasecoaching.fillout.com/mobility-lab',
  },
]

export const getClassById = (id) => {
  return classes.find((cls) => cls.id === id)
}
