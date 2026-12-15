import { socialLinks, sectionFragmentHashes } from '../../fixtures/contracts.js'

describe('external links', () => {
  beforeEach(() => cy.visitHome())

  it('uses secure absolute destinations for every recognition action', () => {
    cy.get('#recognition .content-group a').should('have.length', 12).each(($link) => {
      cy.wrap($link).assertExternalLinkIsSafe()
    })
  })

  it('renders the community organization website actions', () => {
    cy.contains('#organizations article h4', 'Neurodiversity In Tech')
      .closest('article').find('a.button')
      .should('have.text', 'Website')
      .should('have.attr', 'href', 'https://nd-in-tech.org/')
      .and('have.attr', 'aria-label', 'Website: Neurodiversity In Tech (opens in new tab)')
    cy.contains('#organizations article h4', 'Colorado Badged Network')
      .closest('article').find('a.button')
      .should('have.text', 'Website')
      .should('have.attr', 'href', 'https://www.coloradobadgednetwork.com/')
      .and('have.attr', 'aria-label', 'Website: Colorado Badged Network (opens in new tab)')
  })

  it('stages the pending NDIT Wikipedia action only in Media & Publications', () => {
    cy.contains('#recognition .content-group', 'Media & Publications')
      .contains('article h4', 'Wikipedia: ND In Tech')
      .closest('article').find('a.button')
      .should('have.length', 1)
      .and('contain.text', 'Article')
      .and('have.attr', 'href', 'https://en.wikipedia.org/wiki/Neurodiversity_In_Tech')
      .assertExternalLinkIsSafe()
    cy.get('a[href="https://en.wikipedia.org/wiki/Neurodiversity_In_Tech"]').should('have.length', 1)
    cy.contains('#organizations article h4', 'Neurodiversity In Tech')
      .closest('article').find('a.button')
      .should('have.length', 1)
      .and('have.text', 'Website')
      .and('have.attr', 'href', 'https://nd-in-tech.org/')
  })

  it('renders the approved community organization descriptions', () => {
    cy.contains('#organizations article h4', 'Neurodiversity In Tech')
      .closest('article')
      .should('contain.text', 'Founder & Executive Director')
      .and('contain.text', 'Connects neurodivergent tech industry professionals through peer support, career resources, and advocacy.')
    cy.contains('#organizations article h4', 'Colorado Badged Network')
      .closest('article')
      .should('contain.text', 'Co-founder & Marketing Director')
      .and('contain.text', 'Connected Colorado cannabis industry professionals through job opportunities, resources, and events.')
    cy.get('#organizations .organization-role').each(($role) => {
      expect(parseFloat(getComputedStyle($role[0]).marginBottom)).to.be.lessThan(8)
    })
    cy.get('#organizations .organization-description').each(($description) => {
      expect(parseFloat(getComputedStyle($description[0]).marginTop)).to.equal(0)
    })
  })

  it('uses a secure destination for the studio link', () => {
    cy.get('#portfolio a').should('have.length', 1).assertExternalLinkIsSafe()
  })

  it('puts the email action after the website links in the footer', () => {
    cy.get('#contact .icons a .label').then(($labels) => {
      expect([...$labels].map((label) => label.textContent)).to.deep.equal(['LinkedIn', 'GitHub', 'Twitter', 'Email'])
    })
  })

  it('uses the expected destination for every social action', () => {
    Object.entries(socialLinks).forEach(([label, href]) => {
      const ariaLabel = href.startsWith('mailto:') ? label : `${label} (opens in new tab)`
      cy.get(`#contact a[aria-label="${ariaLabel}"]`)
        .should('have.attr', 'href', href)
        .assertExternalLinkIsSafe()
    })
  })

  it('uses the current Neurodiverse Hackers article', () => {
    cy.contains('#recognition article h4', 'Neurodiverse Hackers').closest('article').find('a.button')
      .should(
        'have.attr',
        'href',
        'https://ndhack.org/articles/building-an-inclusive-future',
      )
  })

  it('uses the current St. Ursula alumnae article URL', () => {
    cy.contains('#recognition article h4', 'Arrows Making an Impact')
      .closest('article').find('a.button')
      .should(
        'have.attr',
        'href',
        'https://www.toledosua.org/community/alumnae/news/post/~board/alumnae-news/post/making-an-impact-hayley-witherell',
      )
  })

  it('uses the archived Rooster article URL', () => {
    cy.contains('#recognition article h4', 'The Rooster')
      .closest('article').find('a.button')
      .should(
        'have.attr',
        'href',
        'https://web.archive.org/web/20260307182938/https://therooster.com/articles/despite-the-rules-one-cannabis-industry-group-still-thrives-on-facebook/',
      )
  })

  it('does not create blank, fragment-only, JavaScript, or insecure HTTP external links', () => {
    cy.get('a').each(($link) => {
      const href = $link.attr('href')
      expect(href, $link.text()).to.be.a('string').and.not.be.empty
      expect(href).not.to.match(/^javascript:/i)
      expect(href).not.to.match(/^http:\/\//i)
      if (href.startsWith('#')) expect(sectionFragmentHashes, href).to.include(href)
    })
  })
})
