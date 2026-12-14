export const sectionNavItems = [
  { label: 'About', href: '#about', target: '#about' },
  { label: 'Impact', href: '#impact', target: '#impact' },
  { label: 'Portfolio', href: '#portfolio', target: '#portfolio' },
  { label: 'Orgs', href: '#organizations', target: '#organizations' },
  { label: 'Recognition', href: '#recognition', target: '#recognition' },
  { label: 'Reviews', href: '#reviews', target: '#reviews' },
]

export const sectionScrollTargets = {
  ...Object.fromEntries(sectionNavItems.map(({ href, target }) => [href, target])),
  '#contact': '#contact',
  '#connect': '#contact',
}
