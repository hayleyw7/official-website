describe('portfolio content', () => {
  it('keeps toys and tools together without overflowing the card', () => {
    cy.visitHome()
    for (const width of [320, 390, 440, 1280]) {
      cy.viewport(width, 844)
      cy.get('.portfolio-studio-phrase').should(([phrase]) => {
        const text = phrase.ownerDocument.createRange()
        text.selectNodeContents(phrase)
        expect(text.getClientRects()).to.have.length(1)
        const column = phrase.closest('p').getBoundingClientRect()
        expect(text.getBoundingClientRect().right).to.be.at.most(column.right + 1)
      })
    }
  })

  beforeEach(() => cy.visitHome())

  it('keeps Explore at the standard button width without overflowing its card', () => {
    for (const width of [1280, 768, 390, 320]) {
      cy.viewport(width, 800)
      cy.get('#portfolio .portfolio-studio .button').should(([$button]) => {
        const button = $button.getBoundingClientRect()
        const card = $button.closest('article').getBoundingClientRect()
        const column = $button.closest('article').querySelector('.portfolio-studio-copy').getBoundingClientRect()
        expect(button.width).to.be.closeTo(width <= 736 ? Math.min(152, column.width) : 152, 1)
        expect(button.right).to.be.at.most(card.right)
      })
      cy.assertNoHorizontalOverflow()
    }
  })

  it('links to Bunhouse Labs instead of listing individual apps', () => {
    cy.get('#portfolio h2').should('have.text', 'Portfolio')
    cy.get('#portfolio a').should('have.length', 1)
      .and('have.text', 'Explore')
      .and('have.attr', 'href', 'https://bunhouselabs.com/')
    cy.get('#portfolio article').should('have.length', 1)
      .and('have.css', 'background-color', 'rgb(245, 247, 248)')
      .and('have.css', 'border-top-width', '0px').within(() => {
      cy.get('h3').should('have.text', 'Bunhouse Labs').and('have.css', 'text-align', 'left')
      cy.get('p').should('have.text', 'My indie studio for games, toys, and tools.')
      cy.get('img').should('have.attr', 'src', '/images/bunhouse-logo.svg')
        .and(($img) => {
          expect($img[0].naturalWidth).to.be.greaterThan(0)
          expect($img[0].getBoundingClientRect().width).to.be.at.least(48)
        })
    })
  })
})
