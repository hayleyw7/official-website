describe('keyboard accessibility', () => {
  beforeEach(() => cy.visitHome())

  it('reaches interactive elements in visual document order', () => {
    const recognitionTitles = [
      'Volunteer of the Month',
      'Arrows Making an Impact',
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
      'Neurodiversity In Tech',
      'Colorado Badged Network',
    ]
    const expectedOrder = [
      'Embark',
      'About',
      'Impact',
      'Portfolio',
      'Orgs',
      'Recognition',
      'Reviews',
      'Explore Bunhouse Labs (opens in new tab)',
      'Neurodiversity In Tech',
      'Colorado Badged Network',
      ...recognitionTitles.slice(0, 12),
      'LinkedIn profile (opens in new tab)',
      'GitHub profile (opens in new tab)',
      'Send email',
      'Twitter profile (opens in new tab)',
    ]

    cy.get('a[href]').then(($links) => {
      const actualOrder = [...$links].map((link) => (
        link.closest('article')?.querySelector('h4')?.innerText
        || link.getAttribute('aria-label')
        || link.textContent.trim()
      ))
      expect(actualOrder).to.deep.equal(expectedOrder)
    })

    cy.get('a[href]').each(($link) => {
      expect($link[0].tabIndex, `${$link.attr('href')} tab index`).to.equal(0)
    })
  })

  it('activates Embark with the keyboard', () => {
    cy.get('.embark-btn').focus().type('{enter}')
    cy.location('hash').should('eq', '')
    cy.window().its('scrollY').should('be.greaterThan', 0)
  })
})
