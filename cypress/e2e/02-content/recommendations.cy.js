import { recommendations } from '../../fixtures/contracts.js'

const recommendationCount = Object.values(recommendations).flat().length

describe('reviews content', () => {
  beforeEach(() => cy.visitHome())

  it('renders the recommendation groups and quotes without omissions or duplicates', () => {
    cy.get('#reviews .content-group').should('have.length', Object.keys(recommendations).length)

    Object.entries(recommendations).forEach(([group, titles]) => {
      cy.contains('#reviews .content-group', group).within(() => {
        cy.get('article').should('have.length', titles.length)
        cy.get('.review-quote').then(($quotes) => {
          titles.forEach((title, index) => {
            expect($quotes.eq(index).text()).to.include(`— ${title}`)
          })
        })
      })
    })
  })

  it('wraps each quote in quotation marks without blockquote styling', () => {
    cy.get('#reviews .review-quote').should('have.length', recommendationCount).each(($quote) => {
      cy.wrap($quote).invoke('text').should('match', /^(?:"|“).+(?:"|”) — .+$/)
      cy.wrap($quote).should('have.prop', 'tagName', 'P')
    })
    cy.get('#reviews blockquote').should('not.exist')
  })

  it('uses the Impact palette on featured punctuation while keeping the copy slate', () => {
    cy.get('#reviews .reviews-column-left .review-quote-mark')
      .should('have.css', 'color', 'rgb(187, 181, 225)')
    cy.get('#reviews .reviews-column-right .review-quote-mark')
      .should('have.css', 'color', 'rgb(183, 216, 222)')
    cy.get('#reviews .review-quote-close').should('have.length', 2)
      .each(($mark) => {
        cy.wrap($mark).should('have.css', 'color', 'rgb(246, 170, 164)')
        const mark = $mark[0]
        const style = getComputedStyle(mark)
        expect(parseFloat(style.marginInlineStart)).to.be.closeTo(2, 0.5)
        expect(mark.previousSibling.textContent).not.to.match(/\s$/)
      })
    cy.get('#reviews .review-quote-featured').each(($quote) => {
      cy.wrap($quote).should('have.css', 'color', 'rgb(67, 82, 93)')
    })
  })

  it('ends the Senior Software Engineer quote at very quickly', () => {
    cy.contains('#reviews .review-quote', 'Hayley is an excellent developer')
      .invoke('text').should('match', /very quickly[.]["”] — Senior Software Engineer$/)
  })

  it('keeps LinkedIn in the footer without a duplicate link in Reviews', () => {
    cy.viewport(320, 800)
    cy.assertNoHorizontalOverflow()
    cy.get('#reviews a').should('not.exist')
    cy.get('#contact a[aria-label="LinkedIn profile (opens in new tab)"]')
      .should('have.length', 1)
      .assertExternalLinkIsSafe()
  })
})
