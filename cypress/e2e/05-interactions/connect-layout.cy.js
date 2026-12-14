describe('footer contact layout', () => {
  for (const [width, height] of [[1180, 757], [390, 844]]) {
    it(`keeps the email icon available at ${width}px`, () => {
      cy.viewport(width, height)
      cy.visit('/#contact')
      cy.get('#contact a[href^="mailto:"]').should('be.visible').and('not.have.attr', 'target')
      cy.assertNoHorizontalOverflow()
    })
  }
})
