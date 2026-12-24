describe('accessible reading layout', () => {
  it('keeps a common desktop rail without stretching prose across it', () => {
    cy.viewport(1920, 1080)
    cy.visitHome()
    cy.get('#profile > .container, #impact > .container, #portfolio > .container, #recognition > .container')
      .each(($rail) => {
        expect($rail[0].getBoundingClientRect().width).to.be.closeTo(960, 1)
      })
    cy.get('#impact .impact-item p').each(($paragraph) => {
      const paragraph = $paragraph[0]
      const style = getComputedStyle(paragraph)
      const context = paragraph.ownerDocument.createElement('canvas').getContext('2d')
      context.font = [style.fontWeight, style.fontSize, style.fontFamily].join(' ')
      expect(paragraph.getBoundingClientRect().width).to.be.at.most(context.measureText('0').width * 62 + 1)
      expect(parseFloat(style.lineHeight) / parseFloat(style.fontSize)).to.be.at.least(1.5)
    })
  })

  it('reflows at 320 CSS pixels and keeps readable mobile prose', () => {
    cy.viewport(320, 800)
    cy.visitHome()
    cy.get('#impact .impact-item p').first().should('have.css', 'font-size', '16px')
    cy.assertNoHorizontalOverflow()
  })

  it('keeps the complete hero name and role visible with WCAG text spacing', () => {
    for (const width of [320, 390, 1280]) {
      cy.viewport(width, 800)
      cy.visitHome()
      cy.document().then((doc) => {
        const style = doc.createElement('style')
        style.textContent = `
          * { line-height: 1.5 !important; letter-spacing: 0.12em !important;
              word-spacing: 0.16em !important; }
          p { margin-block-end: 2em !important; }
        `
        doc.head.append(style)
      })
      cy.get('#header h1, #header .tagline').each(($text) => {
        const node = $text[0]
        const range = node.ownerDocument.createRange()
        range.selectNodeContents(node)
        for (const rect of range.getClientRects()) {
          expect(rect.left).to.be.at.least(-1)
          expect(rect.right).to.be.at.most(width + 1)
        }
      })
      cy.assertNoHorizontalOverflow()
    }
  })

  it('keeps the original translucent tagline band with readable dark text', () => {
    cy.visitHome()
    cy.get('body').should('not.have.class', 'is-preload')
    cy.get('#header .tagline')
      .should('have.css', 'background-color', 'rgba(255, 255, 255, 0.8)')
      .and('have.css', 'color', 'rgb(91, 108, 126)')
      .and('have.css', 'opacity', '1')
  })

  it('lets body copy scale to 200% of the default text size', () => {
    cy.viewport(640, 900)
    cy.visitHome()
    cy.get('#impact .impact-item p').first().should('have.css', 'font-size', '16px')
    cy.document().then((doc) => {
      doc.documentElement.style.fontSize = '200%'
    })
    cy.get('#impact .impact-item p').first().should('have.css', 'font-size', '32px')
    cy.assertNoHorizontalOverflow()
  })
})

describe('section heading alignment', () => {
  it('keeps content headings left-aligned at desktop and mobile widths', () => {
    cy.visitHome()
    const headings = '#profile h2, #impact h2, #portfolio h2, #organizations h2, #recognition h2, #reviews h2'

    for (const width of [1280, 320]) {
      cy.viewport(width, 800)
      cy.get(headings).should('have.length', 6).each(($heading) => {
        cy.wrap($heading).should('have.css', 'text-align', 'left').and('have.css', 'font-weight', '700')
        const heading = $heading[0]
        const rail = heading.closest('.container')
        expect(heading.getBoundingClientRect().left).to.be.closeTo(rail.getBoundingClientRect().left, 1)
      })
      cy.get('main h3').each(($heading) => cy.wrap($heading).should('have.css', 'font-weight', '700'))
      cy.get('#header h1').should('have.css', 'text-align', 'center')
      cy.assertNoHorizontalOverflow()
    }
  })
})
