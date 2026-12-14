import { impactHeadings } from '../../fixtures/contracts.js'

describe('impact content', () => {
  beforeEach(() => cy.visitHome())

  it('keeps the heading above the list, aligned to the left rail', () => {
    for (const width of [1280, 320]) {
      cy.viewport(width, 800)
      cy.get('#impact .impact-copy').should(([$layout]) => {
        const header = $layout.querySelector('header')
        const heading = header.getBoundingClientRect()
        const items = $layout.querySelector('.impact-items').getBoundingClientRect()
        expect(getComputedStyle(header).textAlign).to.equal('left')
        expect(heading.bottom).to.be.at.most(items.top)
        expect(heading.left).to.be.closeTo(items.left, 1)
      })
      cy.assertNoHorizontalOverflow()
    }
  })

  it('uses the width for three columns on desktop and stacks on mobile', () => {
    cy.viewport(1280, 800)
    cy.get('#impact .impact-item').should(($items) => {
      const [first, second, third] = [...$items].map((item) => item.getBoundingClientRect())
      expect(second.left).to.be.greaterThan(first.right)
      expect(third.left).to.be.greaterThan(second.right)
      expect(first.top).to.be.closeTo(third.top, 1)
      expect(first.width).to.be.closeTo(third.width, 1)
    })
    cy.viewport(320, 800)
    cy.get('#impact .impact-item').should(($items) => {
      const [first, second, third] = [...$items].map((item) => item.getBoundingClientRect())
      expect(first.left).to.be.closeTo(third.left, 1)
      expect(second.top).to.be.greaterThan(first.bottom)
      expect(third.top).to.be.greaterThan(second.bottom)
    })
    cy.assertNoHorizontalOverflow()
  })

  it('renders every impact area once', () => {
    cy.get('#impact h3').should('have.length', impactHeadings.length)
    cy.get('#impact h3').then(($headings) => {
      expect([...$headings].map((heading) => heading.textContent)).to.deep.equal(impactHeadings)
    })
    cy.get('#impact .impact-item > p').should('have.length', impactHeadings.length)
  })

  it('shows both professional engineering and playful projects without singling out an app', () => {
    cy.get('#impact .impact-item').first().find('p')
      .should('contain.text', 'full-stack software')
      .and('contain.text', 'games, apps, and weird little tools')
      .and('contain.text', "because it's fun to make things.")
  })

  it('keeps the e-commerce specialty on one line as a word', () => {
    for (const width of [320, 1024, 1280, 1920]) {
      cy.viewport(width, 800)
      cy.get('#impact .impact-item > p').first().should(([$paragraph]) => {
        const text = $paragraph.firstChild
        const word = 'e\u2011commerce'
        const index = text.textContent.indexOf(word)
        expect(text.textContent).to.include('primarily for ' + word)
        const range = $paragraph.ownerDocument.createRange()
        range.setStart(text, index)
        range.setEnd(text, index + word.length)
        expect(range.getBoundingClientRect().height).to.be.lessThan(
          parseFloat(getComputedStyle($paragraph).lineHeight),
        )
      })
    }
  })

  it('keeps the Engineering copy in balance with the other columns', () => {
    for (const width of [1024, 1140, 1280, 1920]) {
      cy.viewport(width, 800)
      cy.get('#impact .impact-item > p').should(($paragraphs) => {
        const [engineering, operations, community] = [...$paragraphs].map((paragraph) => paragraph.getBoundingClientRect().height)
        const lineHeight = parseFloat(getComputedStyle($paragraphs[0]).lineHeight)
        expect(engineering, `paragraph balance at ${width}px`).to.be.closeTo((operations + community) / 2, lineHeight + 1)
      })
    }
  })

  it('pairs one decorative cutout icon with each heading', () => {
    const icons = ['fa-code', 'fa-cog', 'fa-users']
    const fills = ['rgb(183, 216, 222)', 'rgb(187, 181, 225)', 'rgb(246, 170, 164)']
    cy.get('#impact .impact-item h3 .impact-icon').should('have.length', 3)
      .each(($icon, index) => {
        cy.wrap($icon).should('have.class', icons[index]).and('have.attr', 'aria-hidden', 'true')
        cy.wrap($icon).find('circle').should('have.css', 'fill', fills[index])
        const maskId = $icon[0].querySelector('circle').getAttribute('mask').slice(5, -1)
        const glyph = $icon[0].ownerDocument.getElementById(maskId).querySelector('text')
        expect(glyph.getAttribute('fill')).to.equal('black')
      })
  })
})
