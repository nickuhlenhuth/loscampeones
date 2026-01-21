export const trainers = {
  north: [
    {
      id: 'trainer-n1',
      name: 'Lawton Gavin',
      specialty: 'Strength & Conditioning',
      certifications: ['Certified Personal Trainer'],
      bio: 'Dedicated trainer helping clients build strength and improve athletic performance.',
      image: '/images/trainers/trainer-1.jpg',
    },
    {
      id: 'trainer-n2',
      name: 'Kelly Fetters',
      specialty: 'Fitness Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Experienced trainer focused on helping clients reach their fitness goals.',
      image: '/images/trainers/trainer-11.jpg',
    },
    {
      id: 'trainer-n3',
      name: 'Garrett Manning',
      specialty: 'Personal Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Passionate about helping clients transform their bodies and lives.',
      image: '/images/trainers/trainer-3.jpg',
    },
    {
      id: 'trainer-n4',
      name: 'Tyler Smith',
      specialty: 'Strength Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Specializes in strength training and muscle building programs.',
      image: '/images/trainers/trainer-4.jpg',
    },
    {
      id: 'trainer-n5',
      name: 'Braden Wuerch',
      specialty: 'Fitness & Conditioning',
      certifications: ['Certified Personal Trainer'],
      bio: 'Helps clients improve their overall fitness and conditioning.',
      image: '/images/trainers/trainer-5.jpg',
    },
    {
      id: 'trainer-n6',
      name: 'Will Cho',
      specialty: 'Personal Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Dedicated to helping clients achieve their personal fitness goals.',
      image: '/images/trainers/trainer-6.jpg',
    },
    {
      id: 'trainer-n7',
      name: 'Austin Barbisch',
      specialty: 'Strength & Conditioning',
      certifications: ['Certified Personal Trainer'],
      bio: 'Expert in strength and conditioning programs.',
      image: '/images/trainers/trainer-7.jpg',
    },
    {
      id: 'trainer-n8',
      name: 'Claire Bays',
      specialty: 'Fitness Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Passionate about helping clients transform their fitness.',
      image: '/images/trainers/trainer-8.jpg',
    },
  ],
  south: [
    {
      id: 'trainer-s1',
      name: 'Rico Gonzales',
      specialty: 'Personal Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Experienced trainer with a passion for helping clients succeed.',
      image: '/images/trainers/trainer-9.jpg',
    },
    {
      id: 'trainer-s2',
      name: 'Henry Eke',
      specialty: 'Strength Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Specializes in strength and muscle building programs.',
      image: '/images/trainers/trainer-10.jpg',
    },
  ],
  'round-rock': [
    {
      id: 'trainer-rr1',
      name: 'Christiana',
      specialty: 'Fitness Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Dedicated to helping clients reach their fitness potential.',
      image: '/images/trainers/trainer-11.jpg',
    },
    {
      id: 'trainer-rr2',
      name: 'Scott Silveus',
      specialty: 'Personal Training',
      certifications: ['Certified Personal Trainer'],
      bio: 'Expert trainer focused on results-driven fitness programs.',
      image: '/images/trainers/trainer-12.jpg',
    },
  ],
}

export const getTrainersByLocation = (locationSlug) => {
  const key = locationSlug === 'austin-north' ? 'north'
            : locationSlug === 'austin-south' ? 'south'
            : 'round-rock'
  return trainers[key] || []
}

export const getAllTrainers = () => {
  return [
    ...trainers.north,
    ...trainers.south,
    ...trainers['round-rock'],
  ]
}
