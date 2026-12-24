describe('motion preferences', () => {
  it('uses smooth scrolling in the default preference', () => {
    cy.visitHome()
    cy.get('html').should('have.css', 'scroll-behavior', 'smooth')
  })

  it('keeps the decorative cloud still in the default preference', () => {
    cy.visitHome()
    cy.get('.cloud-container .fa-cloud')
      .should('have.css', 'animation-name', 'none')
  })

  it('disables smooth scrolling and long transitions for reduced motion', () => {
    cy.then(() => Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] },
    }))
    cy.visitHome()

    cy.get('html').should('have.css', 'scroll-behavior', 'auto')
    cy.get('.cloud-container .fa-cloud, .cloud-container .fa-tint').each(($icon) => {
      cy.wrap($icon).should('have.css', 'animation-name', 'none')
    })
    cy.get('.embark-btn').should(($button) => {
      const durations = getComputedStyle($button[0]).transitionDuration
        .split(',')
        .map((duration) => Number.parseFloat(duration))
      expect(durations.every((duration) => duration <= 0.00001)).to.equal(true)
    })
  })

  afterEach(() => {
    cy.then(() => Cypress.automation('remote:debugger:protocol', {
      command: 'Emulation.setEmulatedMedia',
      params: { features: [] },
    }))
  })
})
