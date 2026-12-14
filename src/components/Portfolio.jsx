import ExternalLink from './ExternalLink.jsx'

export default function Portfolio() {
  return (
    <section id="portfolio" className="main style1 special">
      <div className="container">
        <header className="major"><h2>Portfolio</h2></header>
        <article className="portfolio-studio" aria-labelledby="bunhouse-studio-title">
          <img className="portfolio-studio-mark entity-icon" src="/images/bunhouse-logo.svg" alt="" />
          <div className="portfolio-studio-copy">
            <h3 id="bunhouse-studio-title" className="card-title">Bunhouse Labs</h3>
            <p>My indie studio for games, <span className="portfolio-studio-phrase">toys, and tools.</span></p>
          </div>
          <ExternalLink url="https://bunhouselabs.com/" className="button" label="Explore Bunhouse Labs">Explore</ExternalLink>
        </article>
      </div>
    </section>
  )
}
