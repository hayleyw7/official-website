import { recognitionGroups } from '../data/recognition.js'
import RecognitionCard from './RecognitionCard.jsx'

function RecognitionGrid({ items }) {
  return (
    <div className={`row gtr-150${items.length === 1 ? ' aln-center' : ''}`}>
      {items.map((item) => (
        <RecognitionCard item={item} key={item.title} />
      ))}
    </div>
  )
}

export default function Recognition() {
  return (
    <section id="recognition" className="main style1 special">
      <div className="container">
        <header className="major"><h2>Recognition</h2></header>
        {recognitionGroups.map((group) => (
          <section className="content-group" key={group.title}>
            <h3 className="media-title">{group.title}</h3>
            {group.subgroups ? group.subgroups.map(({ title, key }) => (
              <section className="media-subgroup" aria-label={title} key={key}>
                <p className="media-subgroup-title">{title}</p>
                <RecognitionGrid items={group.items.filter((item) => (item.subgroup ?? 'tech') === key)} />
              </section>
            )) : <RecognitionGrid items={group.items} />}
          </section>
        ))}
      </div>
    </section>
  )
}
