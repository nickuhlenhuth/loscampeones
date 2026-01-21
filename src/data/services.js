export const services = [
  {
    id: 'apex-muscle-therapy',
    name: 'Apex Muscle Therapy',
    provider: 'Jason Ovalle, LMT',
    experience: '25+ years',
    description: 'Professional massage therapy and bodywork designed specifically for athletes and fitness enthusiasts. Jason brings over 25 years of experience helping clients recover faster, move better, and perform at their best.',
    services: [
      {
        name: 'Deep Tissue Massage',
        duration: '60 min',
        description: 'Targeted work on chronic muscle tension and adhesions.',
      },
      {
        name: 'Sports Massage',
        duration: '60 min',
        description: 'Pre and post-workout massage to enhance performance and recovery.',
      },
      {
        name: 'Myofascial Release',
        duration: '60 min',
        description: 'Gentle sustained pressure to release fascial restrictions.',
      },
      {
        name: 'Injury Recovery',
        duration: '60-90 min',
        description: 'Specialized treatment for rehabilitation from injuries.',
      },
    ],
    benefits: [
      'Faster recovery between workouts',
      'Reduced muscle soreness',
      'Improved flexibility and range of motion',
      'Injury prevention',
      'Better sleep quality',
      'Reduced stress and tension',
    ],
    contact: {
      email: 'apex@loscampeonesaustin.com',
      phone: '512-555-0123',
    },
    image: '/images/services/massage.jpg',
    location: 'Available at all locations',
  },
  {
    id: 'ninja-physio',
    name: 'Ninja Physio',
    provider: 'Dr. Physical Therapist',
    description: 'Specialized physical therapy and pain rehabilitation for lifters, athletes, and active individuals. We understand the unique demands of strength training and help you train through and around injuries.',
    services: [
      {
        name: 'Movement Assessment',
        duration: '60 min',
        description: 'Comprehensive evaluation of your movement patterns and limitations.',
      },
      {
        name: 'Pain Management',
        duration: '45 min',
        description: 'Evidence-based treatment for acute and chronic pain.',
      },
      {
        name: 'Return to Lifting',
        duration: '60 min',
        description: 'Structured program to get you back to training safely.',
      },
      {
        name: 'Injury Prevention',
        duration: '45 min',
        description: 'Identify and address weaknesses before they become problems.',
      },
    ],
    benefits: [
      'Train through injuries safely',
      'Fix the root cause of pain',
      'Improve lifting mechanics',
      'Prevent future injuries',
      'Personalized rehab programs',
      'Evidence-based treatments',
    ],
    contact: {
      email: 'ninja@loscampeonesaustin.com',
      website: 'https://ninjaphysio.com',
    },
    image: '/images/services/physio.jpg',
    location: 'Round Rock location',
  },
]

export const getServiceById = (id) => {
  return services.find((service) => service.id === id)
}
