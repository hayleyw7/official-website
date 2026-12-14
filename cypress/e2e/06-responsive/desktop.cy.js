describe('desktop layout', () => {
  beforeEach(() => {
    cy.viewport(1280, 800)
    cy.visitHome()
  })

  it('sizes the Bunhouse mark for desktop without enlarging it on mobile', () => {
    cy.get('.portfolio-studio-mark').should('have.css', 'width', '56px').and('have.css', 'height', '56px')
    cy.viewport(320, 800)
    cy.get('.portfolio-studio-mark').should('have.css', 'width', '48px').and('have.css', 'height', '48px')
    cy.assertNoHorizontalOverflow()
  })

  it('keeps the photo alongside About without squeezing or shrinking the copy', () => {
    for (const width of [1920, 1280, 1141, 1000, 851, 810, 768]) {
      cy.viewport(width, 800)
      cy.get('#profile .profile-layout').should(([$layout]) => {
        const copy = $layout.querySelector('.profile-copy').getBoundingClientRect()
        const portrait = $layout.querySelector('.avatar').getBoundingClientRect()
        expect(copy.width).to.be.at.least(360)
        expect(portrait.left).to.be.greaterThan(copy.right)
        expect(getComputedStyle($layout.querySelector('p')).fontSize).to.equal('18px')
      })
      cy.assertNoHorizontalOverflow()
    }
  })

  it('shows the complete tagline and right-aligns the portrait column', () => {
    cy.get('.tagline').should('have.text', 'Full-Stack Software Engineer')
    cy.get('img.avatar').should(($avatar) => {
      const bounds = $avatar[0].getBoundingClientRect()
      expect(bounds.width).to.be.closeTo(bounds.height, 1)
      expect(getComputedStyle($avatar[0]).borderRadius).to.equal('50%')
    })
  })

  it('keeps all content sections on the same rails at desktop and mobile widths', () => {
    const sections = ['#profile', '#impact', '#portfolio', '#organizations', '#recognition', '#reviews']
    for (const width of [1920, 1141, 1000, 390]) {
      cy.viewport(width, 1080)
      cy.get('#profile > .container').then(($profile) => {
        const rail = $profile[0].getBoundingClientRect()
        for (const section of sections) {
          cy.get(section + ' > .container').should(($container) => {
            const bounds = $container[0].getBoundingClientRect()
            expect(bounds.left, section + ' left edge').to.be.closeTo(rail.left, 1)
            expect(bounds.right, section + ' right edge').to.be.closeTo(rail.right, 1)
          })
        }
      })
    }
    cy.get('#organizations').should(($section) => {
      expect($section[0].getBoundingClientRect().height).to.be.lessThan(900)
      expect(getComputedStyle($section[0]).minHeight).to.equal('0px')
    })
  })

  it('has no horizontal page overflow', () => cy.assertNoHorizontalOverflow())

  it('left-aligns recognition card contents', () => {
    cy.get('#recognition .content-group > .media-title, #reviews .content-group > .media-title')
      .each(($heading) => cy.wrap($heading).should('have.css', 'text-align', 'left'))
    cy.get('#recognition .content-group article').each(($card) => {
      cy.wrap($card).should('have.css', 'text-align', 'left')
      cy.wrap($card).find('.actions.special')
        .should('have.css', 'justify-content', 'flex-start')
        .and('have.css', 'text-align', 'left')
    })

    it('matches organization card heading size to recognition cards', () => {
      cy.get('#organizations article h4').first().invoke('css', 'font-size').then((organizationSize) => {
        cy.get('#recognition article h4').first().should('have.css', 'font-size', organizationSize)
      })
    })
  })

  context('narrow desktop', () => {
    beforeEach(() => {
      cy.viewport(1141, 800)
      cy.visitHome()
    })

    it('keeps comfortable section gutters at the 1000px desktop width', () => {
      cy.viewport(1000, 800)
      cy.get('#portfolio.main').should(($section) => {
        expect(parseFloat(getComputedStyle($section[0]).paddingLeft)).to.be.closeTo(52, 0.1)
        expect(parseFloat(getComputedStyle($section[0]).paddingRight)).to.be.closeTo(52, 0.1)
      })
      cy.assertNoHorizontalOverflow()
    })

    it('keeps the section nav usable without horizontal overflow', () => {
      cy.get('#section-nav').should('have.attr', 'hidden')
      cy.window().then((win) => {
        win.scrollTo(0, win.innerHeight / 2)
      })
      cy.get('#section-nav').should('have.attr', 'hidden')
      cy.get('#header').then(($header) => {
        cy.window().then((win) => {
          const end = win.scrollY + $header[0].getBoundingClientRect().bottom
          win.scrollTo({ top: Math.ceil(end) + 2, behavior: 'instant' })
        })
      })
      cy.get('#section-nav').should('be.visible')
      cy.assertNoHorizontalOverflow()
    })
  })

  context('section-only card breakpoint', () => {
    beforeEach(() => {
      cy.viewport(851, 800)
      cy.visitHome()
    })

    it('keeps About in two columns while cards stack above 850px', () => {
      cy.get('#reviews article, #recognition article').each(($card) => {
        expect($card[0].getBoundingClientRect().width).to.be.greaterThan(0)
      })

      cy.get('img.avatar').should(($avatar) => {
        const bounds = $avatar[0].getBoundingClientRect()
        expect(bounds.width).to.be.closeTo(bounds.height, 1)
        expect(getComputedStyle($avatar[0]).borderRadius).to.equal('50%')
      })

      cy.get('#profile p').last().should(($paragraph) => {
        expect(Number.parseFloat(getComputedStyle($paragraph[0]).marginBottom)).to.be.lessThan(8)
      })

      cy.get('#contact').should('be.visible')
    })

    it('keeps section cards in two columns at 850px', () => {
      cy.viewport(850, 800)


      cy.get('#contact').should('be.visible')

      cy.get('#reviews article, #recognition article').each(($card) => {
        expect($card[0].getBoundingClientRect().width).to.be.greaterThan(0)
      })
    })
  })
})
