export const sections = [
  { id: 'about', heading: 'About' },
  { id: 'impact', heading: 'Impact' },
  { id: 'portfolio', heading: 'Portfolio' },
  { id: 'recognition', heading: 'Recognition' },
  { id: 'reviews', heading: 'Reviews' },
]

export const sectionNav = [
  { label: 'About', href: '#about' },
  { label: 'Impact', href: '#impact' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Orgs', href: '#organizations' },
  { label: 'Recognition', href: '#recognition' },
  { label: 'Reviews', href: '#reviews' },
]

export const sectionFragmentHashes = sectionNav.map((item) => item.href)

export const impactHeadings = [
  'Engineering',
  'Operations',
  'Community',
]

export const recommendations = {
  Autotroph: [
    'Engineering Manager',
    'Director of Marketing',
    'Cofounder & Managing Director',
    'Senior Customer Success Manager',
    'Director of Design',
    'Software Developer',
  ],
  'ID Business Solutions': [
    'DevOps Engineer',
    'Senior Software Engineer',
  ],
}

export const recognition = {
  'Awards & Honors': ['Volunteer of the Month', 'Arrows Making an Impact'],
  'Media & Publications': [
    'Turing Alumni Showcase',
    'The Cognitive Edge',
    'Neurodiverse Hackers',
    'Sound Bytes',
    'Wikipedia: ND In Tech',
    'Autistic Techie',
    'Wikipedia: CBN',
    'GEN Biotech News',
    'Seed to Sound',
    'The Rooster',
  ],
}

export const socialLinks = {
  'Twitter profile': 'https://twitter.com/hayleywitherell',
  'GitHub profile': 'https://github.com/hayleyw7',
  'LinkedIn profile': 'https://www.linkedin.com/in/hayleywitherell',
}
