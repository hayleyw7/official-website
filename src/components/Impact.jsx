import { useId } from 'react'
import { impactAreas } from '../data/impact.js'

const glyphs = { 'fa-code': '\uf121', 'fa-cog': '\uf013', 'fa-users': '\uf0c0' }

export default function Impact() {
  const iconId = useId()

  return (
    <section id="impact" className="main style1">
      <svg className="impact-icon-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          {impactAreas.map(({ icon }) => (
            <mask key={icon} id={`${iconId}-${icon}`} maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
              <rect width="100" height="100" fill="white" />
              <text className="impact-icon-glyph" x="50" y="50" textAnchor="middle" dominantBaseline="central" fill="black">
                {glyphs[icon]}
              </text>
            </mask>
          ))}
        </defs>
      </svg>
      <div className="container">
        <div className="impact-copy">
          <header className="major"><h2>Impact</h2></header>
          <div className="impact-items">
            {impactAreas.map(({ title, description, icon }) => (
              <article className="impact-item" key={title}>
                <h3>
                  <svg className={`impact-icon ${icon}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
                    <circle cx="50" cy="50" r="50" fill="currentColor" mask={`url(#${iconId}-${icon})`} />
                  </svg>
                  {title}
                </h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
