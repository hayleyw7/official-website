import ExternalLink from './ExternalLink.jsx'

export default function RecognitionCard({ item }) {
  const hasIcon = Boolean(item.iconUrl || item.iconFallback)

  return (
    <article className={`col-6 col-12-medium${hasIcon ? ' card-with-icon' : ''}`}>
      <h4 className="card-title">
        {hasIcon && (
          <span className="card-icon-slot" aria-hidden="true">
            {item.iconUrl && (
              <img
                className={`entity-icon${item.roundLogo ? ' entity-icon-round' : ''}${item.iconSize ? ` ${item.iconSize}` : ''}${item.darkLogo ? ' entity-icon-dark' : ''}${item.lightBackground ? ' entity-icon-light-background' : ''}`}
                src={item.iconUrl}
                alt=""
                aria-hidden="true"
                onError={(event) => {
                  event.currentTarget.hidden = true
                  const fallback = event.currentTarget.nextElementSibling
                  if (fallback) fallback.hidden = false
                }}
              />
            )}
            {item.iconFallback && <span className="entity-icon-fallback" aria-hidden="true" hidden={Boolean(item.iconUrl)}>{item.iconFallback}</span>}
          </span>
        )}
        <span className="card-title-text">{item.title}</span>
      </h4>
      <p className={item.role ? 'organization-role' : undefined}>{item.role || item.description}</p>
      {item.role && <p className="organization-description">{item.description}</p>}
      <ul className="actions special">
        <li>
          {item.comingSoon ? (
            <button type="button" className="button" disabled>
              {item.label}
            </button>
          ) : (
            <ExternalLink url={item.url} className="button" label={item.label + ": " + item.title}>{item.label}</ExternalLink>
          )}
        </li>
      </ul>
    </article>
  )
}
