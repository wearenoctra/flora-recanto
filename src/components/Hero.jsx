import Icon from './Icon'
import { Sprig } from './illustrations/Botanicals'
import { business, maps } from '../data/site'
import './Hero.css'

export default function Hero() {
  const sunday = business.hours.find((h) => h.days === 'Domingo')
  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <div className="hero__field" aria-hidden="true" />
      <div className="hero__inner wrap">
        <div className="hero__copy">
          <h1 id="hero-title">
            <span className="kicker hero__kicker">Floricultura e viveiro de plantas em São Carlos - SP</span>{' '}
            <span className="hero__headline">
              Plante amor, <em>colha bem-estar.</em>
            </span>
          </h1>
          <p className="lead">
            Plantas ornamentais e frutíferas, flores, suculentas e acessórios para jardinagem.
          </p>
          <div className="hero__actions">
            <a className="btn" href="#floricultura">
              Conheça nossa floricultura <Icon name="arrow" size={16} />
            </a>
            <a className="btn btn--ghost" href={business.phoneHref}>
              <Icon name="phone" size={16} /> Fale conosco
            </a>
          </div>
          <ul className="hero__info" aria-label="Endereço e telefone">
            <li>
              <a href={maps.place} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" size={16} /> {business.address.street}
              </a>
            </li>
            <li>
              <a href={business.phoneHref}>
                <Icon name="phone" size={16} /> {business.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <figure className="hero__media">
          <Sprig className="hero__sprig" />
          <div className="hero__frame">
            <img
              src="images/hero-suculentas-480.webp"
              width="480"
              height="600"
              alt="Três suculentas echeveria em vaso de barro com pedrinhas brancas, Flora Recanto"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          {sunday && (
            <figcaption className="hero__quote">
              <span>
                Aberto aos domingos, das {sunday.hours}.
              </span>
            </figcaption>
          )}
        </figure>
      </div>
    </section>
  )
}
