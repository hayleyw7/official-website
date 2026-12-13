describe('desktop layout', () => {
  beforeEach(() => {
    cy.viewport(1280, 800)
    cy.visitHome()
  })

  it('uses two columns for the introduction and impact areas', () => {
    cy.get('.main-content-container').then(($column) => {
      expect($column[0].getBoundingClientRect().width).to.be.closeTo(
        $column[0].parentElement.getBoundingClientRect().width / 2,
        2,
      )
    })
    cy.get('.major-icons-container').then(($column) => {
      expect($column[0].getBoundingClientRect().width).to.be.closeTo(
        $column[0].parentElement.getBoundingClientRect().width / 2,
        2,
      )
    })
  })

  it('uses three balanced rows of two impact icons in the side column', () => {
    cy.get('#impact ul.major-icons li').then(($icons) => {
      const rows = [...$icons].map((icon) => Math.round(icon.getBoundingClientRect().top))
      ;[[0, 1], [2, 3], [4, 5]].forEach((row) => {
        expect(new Set(row.map((index) => rows[index])).size).to.equal(1)
      })
      expect(rows[2]).to.be.greaterThan(rows[0])
      expect(rows[4]).to.be.greaterThan(rows[2])
    })
    cy.get('#impact ul.major-icons .icon').then(($icons) => {
      const bounds = [...$icons].map((icon) => icon.getBoundingClientRect())
      ;[[0, 1], [2, 3], [4, 5]].forEach(([left, right]) => {
        expect(bounds[right].left - bounds[left].right).to.be.at.least(8)
      })
      ;[[0, 2, 4], [1, 3, 5]].forEach((column) => {
        column.slice(1).forEach((index, position) => {
          expect(bounds[index].top - bounds[column[position]].bottom).to.be.at.least(8)
        })
      })
    })
  })

  it('shows the complete tagline and right-aligns the portrait column', () => {
    cy.get('.tagline').should('have.text', 'Full-Stack Software Engineer')
    cy.get('.avatar-container').should('have.css', 'justify-content', 'flex-end')
    cy.get('img.avatar').should(($avatar) => {
      const bounds = $avatar[0].getBoundingClientRect()
      expect(bounds.width).to.be.closeTo(bounds.height, 1)
      expect(getComputedStyle($avatar[0]).borderRadius).to.equal('50%')
    })
  })

  it('keeps the skill labels separated inside their panel', () => {
    cy.get('.skill-col').then(($box) => {
      cy.get('.skill').then(($skills) => {
        const bounds = [...$skills].map((skill) => skill.getBoundingClientRect())
        expect($skills).to.have.length(4)
        expect(getComputedStyle($box[0]).borderStyle).to.equal('solid')
        expect(getComputedStyle($box[0]).backgroundColor).to.equal('rgb(245, 247, 248)')
        bounds.forEach((bound) => expect(bound.width).to.be.greaterThan(0))
        bounds.slice(1).forEach((bound, index) => {
          expect(bound.left - bounds[index].right).to.be.at.least(0)
        })
      })
    })
  })

  it('aligns the skills box with the text column above', () => {
    cy.get('#profile .main-content').then(($textColumn) => {
      cy.get('.skill-col').then(($skills) => {
        const textBounds = $textColumn[0].getBoundingClientRect()
        const skillBounds = $skills[0].getBoundingClientRect()
        expect(skillBounds.left).to.be.closeTo(textBounds.left, 1)
        const skillsContainer = $skills[0].closest('.container').getBoundingClientRect()
        expect(skillBounds.width).to.be.closeTo(skillsContainer.width, 1)
      })
    })
  })

  it('keeps heading phrases together when they wrap', () => {
    cy.get('#impact h2 .mobile-line-break')
      .each(($line) => cy.wrap($line).should('have.css', 'white-space', 'nowrap'))
  })

  it('caps the four card and review sections without narrowing About or Impact', () => {
    cy.viewport(1920, 1080)
    cy.get('#organizations .container, #portfolio .container, #reviews .container, #recognition .container').each(($container) => {
      const container = $container[0]
      const bounds = container.getBoundingClientRect()
      const viewportWidth = container.ownerDocument.documentElement.clientWidth
      expect(bounds.width).to.be.at.most(1024)
      expect(bounds.left).to.be.closeTo(viewportWidth - bounds.right, 1)
      expect(bounds.left).to.be.at.least(64)
    })
    cy.get('#profile > .container, #skills > .container, #impact > .container').each(($container) => {
      const container = $container[0]
      const originalWidth = 60 * Number.parseFloat(getComputedStyle(container).fontSize)
      expect(container.getBoundingClientRect().width).to.be.closeTo(originalWidth, 1)
    })
    cy.get('#organizations').should(($section) => {
      expect($section[0].getBoundingClientRect().height).to.be.lessThan(900)
      expect(getComputedStyle($section[0]).minHeight).to.equal('0px')
    })
  })

  it('has no horizontal page overflow', () => cy.assertNoHorizontalOverflow())

  it('left-aligns project and recognition card contents', () => {
    cy.get('#portfolio .content-group > .media-title, #recognition .content-group > .media-title, #reviews .content-group > .media-title')
      .each(($heading) => cy.wrap($heading).should('have.css', 'text-align', 'left'))
    cy.get('#portfolio .content-group article, #recognition .content-group article').each(($card) => {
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

  it('places the single Critterwave card in the left project column', () => {
    cy.contains('#portfolio article h4', 'Critterwave').closest('article').then(($card) => {
      const card = $card[0].getBoundingClientRect()
      const row = $card[0].parentElement.getBoundingClientRect()
      expect(card.left).to.be.closeTo(row.left, 1)
    })
  })

  context('narrow desktop', () => {
    beforeEach(() => {
      cy.viewport(1141, 800)
      cy.visitHome()
    })

    it('keeps the two-column desktop layout just above the breakpoint', () => {
      cy.get('.main-content-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width / 2,
          2,
        )
      })
      cy.get('.major-icons-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width / 2,
          2,
        )
      })
      cy.get('#impact h2 .mobile-line-break').should('have.css', 'display', 'inline')
    })

    it('splits Community Impact onto a new line at 1140px', () => {
      cy.viewport(1140, 800)
      cy.get('#impact h2 .mobile-line-break').should('have.css', 'display', 'block')
    })

    it('keeps the skills column split at 983px', () => {
      cy.viewport(983, 800)
      cy.get('#skills .col-6').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width,
          2,
        )
      })
      cy.get('.skill-col').should('be.visible')
      cy.assertNoHorizontalOverflow()
    })

    it('keeps impact tiles separated near the desktop breakpoint', () => {
      cy.viewport(983, 800)
      cy.get('#impact ul.major-icons .icon').then(($icons) => {
        const bounds = [...$icons].map((icon) => icon.getBoundingClientRect())
        ;[[0, 1], [2, 3], [4, 5]].forEach(([left, right]) => {
          expect(bounds[right].left - bounds[left].right).to.be.at.least(8)
        })
        ;[[0, 2, 4], [1, 3, 5]].forEach((column) => {
          column.slice(1).forEach((index, position) => {
            expect(bounds[index].top - bounds[column[position]].bottom).to.be.at.least(8)
          })
        })
      })
    })

    it('keeps comfortable section gutters at the 1000px desktop width', () => {
      cy.viewport(1000, 800)
      cy.get('#portfolio.main').should(($section) => {
        expect(parseFloat(getComputedStyle($section[0]).paddingLeft)).to.equal(52)
        expect(parseFloat(getComputedStyle($section[0]).paddingRight)).to.equal(52)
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
        cy.window().then((win) => win.scrollTo(0, $header.outerHeight()))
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

    it('keeps profile in two columns while cards stack above 850px', () => {
      cy.get('.main-content-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width / 2,
          2,
        )
      })
      cy.get('.major-icons-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width,
          2,
        )
      })
      cy.get('#impact ul.major-icons li').then(($icons) => {
        const firstRowTop = $icons[0].getBoundingClientRect().top
        const firstRow = [...$icons].filter((icon) => (
          Math.abs(icon.getBoundingClientRect().top - firstRowTop) < 1
        ))
        expect(firstRow.length).to.equal(6)
      })

      cy.get('#portfolio article, #reviews article, #recognition article').each(($card) => {
        expect($card[0].getBoundingClientRect().width).to.be.greaterThan(0)
      })

      cy.get('img.avatar').should(($avatar) => {
        const bounds = $avatar[0].getBoundingClientRect()
        expect(bounds.width).to.be.closeTo(bounds.height, 1)
        expect(getComputedStyle($avatar[0]).borderRadius).to.equal('50%')
      })

      cy.get('.last-intro-para').should(($paragraph) => {
        expect(Number.parseFloat(getComputedStyle($paragraph[0]).marginBottom)).to.be.lessThan(8)
      })

      cy.get('#impact h2 .mobile-line-break').should('have.css', 'display', 'block')
      cy.get('.skill-col').should(($skills) => {
        expect(Number.parseFloat(getComputedStyle($skills[0]).paddingTop)).to.be.lessThan(8)
      })
      cy.get('#contact').should('be.visible')
    })

    it('keeps section cards in two columns at 850px', () => {
      cy.viewport(850, 800)

      cy.get('.main-content-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width,
          2,
        )
      })

      cy.get('.major-icons-container').then(($column) => {
        expect($column[0].getBoundingClientRect().width).to.be.closeTo(
          $column[0].parentElement.getBoundingClientRect().width,
          2,
        )
      })

      cy.get('#impact h2 .mobile-line-break').should('have.css', 'display', 'block')
      cy.get('#contact').should('be.visible')

      cy.get('#portfolio article, #reviews article, #recognition article').each(($card) => {
        expect($card[0].getBoundingClientRect().width).to.be.greaterThan(0)
      })
    })
  })
})
