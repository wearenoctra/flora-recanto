import Icon from './Icon'
import { illustrations } from './illustrations/Botanicals'
import { business, categories } from '../data/site'
import './Categories.css'

function Media({ item }) {
  if (item.image) {
    return (
      <img
        src={item.image}
        srcSet={item.imageSet}
        sizes={item.sizes}
        width={item.width}
        height={item.height}
        alt={item.imageAlt}
        loading="lazy"
        decoding="async"
      />
    )
  }
  const Art = illustrations[item.art]
  return <Art />
}

export default function Categories() {
  return (
    <section id="plantas" className="cats" aria-labelledby="cats-title">
      <div className="wrap">
        <header className="cats__head">
          <div>
            <p className="kicker reveal">Plantas e flores</p>
            <h2 id="cats-title" className="reveal">
              Do viveiro para o seu <em>jardim.</em>
            </h2>
          </div>
          <p className="lead reveal">
            Uma amostra do que você encontra na nossa loja de plantas em São Carlos. A disponibilidade varia, então
            vale ligar e confirmar antes de vir.
          </p>
        </header>

        <ul className="cats__grid">
          {categories.map((item, i) => (
            <li key={item.id} className={`cat cat--${item.span} reveal`} style={{ '--delay': `${(i % 2) * 0.08}s` }}>
              <div className={`cat__media cat__media--${item.bg}`}>
                <Media item={item} />
              </div>
              <div className="cat__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <a className="text-link cat__link" href={business.phoneHref}>
                  Consultar disponibilidade <Icon name="arrow" size={15} />
                  <span className="sr-only"> de {item.title.toLowerCase()} por telefone</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
