describe('document metadata', () => {
  const previewDescription = 'Full-stack software engineer focused on usability, complex workflows, and AI automation, turning ideas into practical solutions.'

  beforeEach(() => cy.visitHome())

  it('sets the language, title, description, viewport, and favicon', () => {
    cy.get('html').should('have.attr', 'lang', 'en')
    cy.title().should('eq', 'Hayley Witherell | Software Engineer')
    cy.get('meta[name="description"]')
      .should('have.attr', 'content', previewDescription)
    cy.get('meta[name="viewport"]').should('have.attr', 'content', 'width=device-width, initial-scale=1.0')
    cy.get('meta[name="referrer"]').should('have.attr', 'content', 'strict-origin-when-cross-origin')
    cy.get('link[rel="icon"]').should('have.attr', 'href', '/images/favicon.ico')
  })

  it('sets one canonical homepage URL', () => {
    cy.get('link[rel="canonical"]')
      .should('have.length', 1)
      .and('have.attr', 'href', 'https://hayw.dev/')
  })

  it('publishes robots.txt and a sitemap with the canonical homepage', () => {
    cy.request('/robots.txt').then(({ status, body }) => {
      expect(status).to.eq(200)
      expect(body).to.include('User-agent: *')
      expect(body).to.include('Allow: /')
      expect(body).to.include('Sitemap: https://hayw.dev/sitemap.xml')
    })
    cy.request('/sitemap.xml').then(({ status, body }) => {
      expect(status).to.eq(200)
      const sitemap = new DOMParser().parseFromString(body, 'application/xml')
      expect(sitemap.querySelector('parsererror')).to.be.null
      const locations = sitemap.getElementsByTagNameNS('http://www.sitemaps.org/schemas/sitemap/0.9', 'loc')
      expect(locations).to.have.length(1)
      expect(locations[0].textContent).to.eq('https://hayw.dev/')
    })
  })

  it('provides complete Open Graph metadata', () => {
    const expected = {
      title: 'Hayley Witherell',
      description: previewDescription,
      image: 'https://hayw.dev/images/preview-card-20260630.png',
      url: 'https://hayw.dev',
      type: 'website',
    }

    Object.entries(expected).forEach(([property, content]) => {
      cy.get(`meta[property="og:${property}"]`).should('have.attr', 'content', content)
    })
  })

  it('provides complete Twitter card metadata', () => {
    const expected = {
      card: 'summary_large_image',
      title: 'Hayley Witherell',
      description: previewDescription,
      image: 'https://hayw.dev/images/preview-card-20260630.png',
      url: 'https://hayw.dev',
    }

    Object.entries(expected).forEach(([name, content]) => {
      cy.get(`meta[name="twitter:${name}"]`).should('have.attr', 'content', content)
    })
  })
})
