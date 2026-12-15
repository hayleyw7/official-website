describe('mobile and narrow layout', () => {
  const revealSectionNav = () => {
    cy.get('#header .embark-btn').should('be.visible').click()
    cy.get('#section-nav').should('be.visible')
  }

  const viewports = [
    ['common phone', 375, 667],
    ['minimum supported', 320, 568],
    ['short phone', 390, 420],
  ]

  it('uses solid slate on mobile but keeps the desktop navbar translucent', () => {
    cy.viewport(390, 800)
    cy.visitHome()
    revealSectionNav()
    cy.get('#section-nav').should('have.css', 'background-color')
      .and('match', /^rgb\(/)
    cy.viewport(1280, 800)
    cy.get('#section-nav').should('have.css', 'background-color')
      .and('match', /^rgba\(.*0\.96\)$/)
  })

  viewports.forEach(([name, width, height]) => {
    context(name, () => {
      beforeEach(() => {
        cy.viewport(width, height)
        cy.visitHome()
      })

      it('hides secondary tagline details while keeping the primary role', () => {
        cy.get('.tagline').should('have.text', 'Full-Stack Software Engineer')
        cy.get('.tagline').should('have.text', 'Full-Stack Software Engineer')
      })

      it('keeps the tagline background full width', () => {
        cy.window().then((win) => {
          cy.get('.tagline').then(($tagline) => {
            const bounds = $tagline[0].getBoundingClientRect()
            expect(bounds.left).to.be.at.most(0)
            expect(bounds.right).to.be.at.least(win.document.documentElement.clientWidth)
          })
        })
      })

      it('keeps all buttons inside the viewport', () => {
        cy.get('a.button').each(($button) => {
          const bounds = $button[0].getBoundingClientRect()
          expect(bounds.left).to.be.at.least(0)
          expect(bounds.right).to.be.at.most(width)
        })
      })

      it('keeps every section navigation link inside the viewport', () => {
        revealSectionNav()
        cy.get('#section-nav a').each(($link) => {
          const bounds = $link[0].getBoundingClientRect()
          expect(bounds.left).to.be.at.least(0)
          expect(bounds.right).to.be.at.most(width)
        })
      })

      it('keeps the section navigation fully visible on short viewports', () => {
        revealSectionNav()
        cy.get('#section-nav').should(($nav) => {
          const bounds = $nav[0].getBoundingClientRect()
          expect(bounds.top).to.be.at.least(0)
          expect(bounds.bottom).to.be.at.most(height)
        })
      })

      it('lays out section navigation in two rows of three items', () => {
        revealSectionNav()
        cy.get('#section-nav li').then(($items) => {
          const rows = [...$items].map((item) => item.getBoundingClientRect().top)
          expect(new Set(rows.slice(0, 3)).size).to.eq(1)
          expect(new Set(rows.slice(3)).size).to.eq(1)
          expect(rows[3]).to.be.greaterThan(rows[0])
        })
        cy.get('#section-nav ul').should(($nav) => {
          const styles = getComputedStyle($nav[0])
          expect(styles.rowGap).to.equal('0px')
          expect(Number.parseFloat(styles.columnGap)).to.be.greaterThan(0)
        })
      })

      it('slightly emphasizes the active mobile navigation link', () => {
        cy.get('#section-nav a[href="#about"]').invoke('attr', 'aria-current', 'page')
          .should('have.css', 'font-weight', '600')
      })

      it('fits the larger labels in a shorter navbar across phone widths', () => {
        for (const width of [320, 360, 384, 412, 480]) {
          cy.viewport(width, 844)
          cy.visitHome()
          revealSectionNav()
          cy.get('#section-nav').should(([$nav]) => {
            expect($nav.getBoundingClientRect().height).to.be.at.most(93)
          })
          cy.get('#section-nav a[href="#recognition"]').invoke('attr', 'aria-current', 'page')
          cy.get('#section-nav a').each(([$link]) => {
            const bounds = $link.getBoundingClientRect()
            const label = $link.ownerDocument.createRange()
            label.selectNodeContents($link)
            const text = label.getBoundingClientRect()
            expect(getComputedStyle($link).fontSize).to.equal('14px')
            expect(getComputedStyle($link).textTransform).to.equal('none')
            expect(bounds.height).to.be.at.least(44)
            expect(bounds.left).to.be.at.least(0)
            expect(bounds.right).to.be.at.most(width)
            expect(text.left).to.be.at.least(bounds.left - 1)
            expect(text.right).to.be.at.most(bounds.right + 1)
          })
          cy.assertNoHorizontalOverflow()
        }
      })

      it('aligns both navigation rows in three balanced columns', () => {
        revealSectionNav()
        cy.get('#section-nav li a').should('have.length', 6).then(($links) => {
          const bounds = [...$links].map((link) => link.getBoundingClientRect())
          for (let column = 0; column < 3; column += 1) {
            const first = bounds[column]
            const second = bounds[column + 3]
            expect((first.left + first.right) / 2).to.be.closeTo((second.left + second.right) / 2, 2)
            const textCenter = (link) => {
              const range = link.ownerDocument.createRange()
              range.selectNodeContents(link)
              const label = range.getBoundingClientRect()
              return label.top + label.height / 2
            }
            const linkCenterGap = (second.top + second.height / 2) - (first.top + first.height / 2)
            const labelCenterGap = textCenter($links[column + 3]) - textCenter($links[column])
            expect(linkCenterGap - labelCenterGap).to.be.closeTo(7, 1)
          }
        })
      })

      it('keeps Embark full height and lets other sections size to their content', () => {
        cy.get('#header').should(($hero) => {
          const styles = getComputedStyle($hero[0])
          expect(styles.minHeight).to.equal(`${height}px`)
          expect(styles.alignContent).to.equal('center')
          expect($hero[0].getBoundingClientRect().height).to.be.at.least(height)
        })
        cy.get('#section-nav').should('not.be.visible')
        cy.get('#about, #impact, #portfolio, #reviews, #recognition, #organizations').each(($section) => {
          expect(getComputedStyle($section[0]).minHeight, $section[0].id).to.equal('0px')
        })
      })

      it('centers the profile within About', () => {
        cy.get('#about')
          .should('have.css', 'display', 'flex')
          .and('have.css', 'flex-direction', 'column')
          .and('have.css', 'justify-content', 'center')
        cy.get('#about > #profile').should('exist')
      })

      it('keeps the portrait responsive and circular', () => {
        cy.get('img.avatar').then(($avatar) => {
          const bounds = $avatar[0].getBoundingClientRect()
          expect(bounds.width).to.be.at.most(width)
          expect(bounds.height).to.be.at.most(368)
          expect(bounds.width).to.be.closeTo(bounds.height, 1)
          expect(getComputedStyle($avatar[0]).borderRadius).to.equal('50%')
        })
      })

      it('centers each Impact icon beside its heading without overflow', () => {
        cy.get('#impact .impact-item h3').should('have.length', 3).each(($heading) => {
          cy.wrap($heading).should('have.css', 'align-items', 'center')
          cy.wrap($heading).find('.impact-icon').should('be.visible')
          expect($heading[0].getBoundingClientRect().right).to.be.at.most(width)
        })
      })

      it('left-aligns recognition titles with their descriptions', () => {
        cy.get('#recognition .content-group article').each(($article) => {
          cy.wrap($article).find('h4').should('have.css', 'text-align', 'left')
          cy.wrap($article).find('p').should('have.css', 'text-align', 'left')
        })
      })

      it('left-aligns recommendation quotes on mobile', () => {
        cy.get('#reviews .content-group article').each(($article) => {
          cy.wrap($article).find('.review-quote').should('have.css', 'text-align', 'left')
        })
      })

      it('shows the short About and Impact headings', () => {
        cy.get('#profile h2')
          .should('have.text', 'About')
          .and('not.have.descendants', '.mobile-line-break')
        cy.get('#impact h2').should('have.text', 'Impact')
      })

      it('matches organization card heading size to recognition cards', () => {
        cy.get('#organizations article h4').first().invoke('css', 'font-size').then((organizationSize) => {
          cy.get('#recognition article h4').first().should('have.css', 'font-size', organizationSize)
        })
      })

      it('keeps organization action spacing aligned with recognition cards', () => {
        cy.get('#recognition article > p:last-of-type, #organizations article > p:last-of-type').each(($description) => {
          expect(parseFloat(getComputedStyle($description[0]).marginBottom)).to.be.closeTo(10.4, 0.1)
        })
        cy.get('#organizations .organization-role').each(($role) => {
          expect(parseFloat(getComputedStyle($role[0]).marginBottom)).to.be.lessThan(8)
        })
      })

      it('uses compact spacing between recognition groups', () => {
        cy.get('#recognition .content-group:first-of-type')
          .should('have.css', 'margin-top', '0px')
        cy.get('#recognition .content-group:not(:first-of-type)')
          .should('have.length', 1)
          .each(($group) => {
            cy.wrap($group).should('have.css', 'margin-top', '12px')
          })
      })

      it('uses matching vertical padding across main sections', () => {
        const sectionSelectors = ['#impact', '#reviews', '#portfolio', '#recognition']
        cy.get('#impact').invoke('css', 'padding-top').then((paddingTop) => {
          cy.get('#impact').invoke('css', 'padding-bottom').then((paddingBottom) => {
            sectionSelectors.forEach((selector) => {
              cy.get(selector).should('have.css', 'padding-top', paddingTop)
              cy.get(selector).should('have.css', 'padding-bottom', paddingBottom)
            })
          })
        })
      })

      it('has no horizontal page overflow', () => cy.assertNoHorizontalOverflow())
    })
  })
})
