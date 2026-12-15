import { sections } from '../../fixtures/contracts.js'

describe('header and introduction content', () => {
  beforeEach(() => cy.visitHome())

  it('identifies the owner and professional roles', () => {
    cy.get('h1').should('have.text', 'Hayley Witherell')
    cy.get('.tagline').should('have.text', 'Full-Stack Software Engineer')
  })

  it('exposes one primary page heading and the expected section headings', () => {
    cy.get('h1').should('have.length', 1)
    sections.forEach(({ id, heading }) => {
      cy.get(`#${id}`).contains('h2', heading).should('exist')
    })
  })

  it('renders all introduction paragraphs without truncating their core claims', () => {
    cy.get('#profile p').should('have.length', 2).first()
      .should('contain.text', 'intuitive experiences. Develops features and internal tools')
    cy.get('#profile p').last().should('contain.text', 'Always diving into new models')
    cy.get('#profile').should('contain.text', 'Usability-focused software engineer translating complex challenges into thoughtful, intuitive experiences.')
    cy.get('#profile').should('contain.text', 'untangles production bugs')
    cy.get('#profile').should('contain.text', 'multi-agent workflows')
  })

  it('emphasizes only the opening role in the About copy', () => {
    cy.get('#profile p strong').should('have.length', 1)
      .and('have.text', 'Usability-focused software engineer')
      .and('have.css', 'font-weight', '700')
  })

  it('shows the About heading', () => {
    cy.get('#profile h2').should('have.text', 'About')
  })

  it('keeps About focused on the profile without a separate skills strip', () => {
    cy.get('#about > #profile').should('exist')
    cy.get('#skills').should('not.exist')
  })

  it('gives the portrait a useful text alternative', () => {
    cy.get('img.avatar').should('have.attr', 'alt', 'Hayley Witherell')
  })
})
