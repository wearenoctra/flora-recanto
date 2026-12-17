import Icon from './Icon'
import { LogoMark } from './Logo'
import { business, maps } from '../data/site'
import './CallToAction.css'

export default function CallToAction() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <LogoMark size={520} className="cta__mark" />
      <div className="cta__inner wrap">
        <h2 id="cta-title" className="reveal">
          Seu próximo cantinho verde <em>começa aqui.</em>
        </h2>
        <div className="cta__side reveal">
          <p>
            Venha conhecer a Flora Recanto e encontre plantas, flores e acessórios para dar vida às suas ideias.
          </p>
          <div className="cta__actions">
            <a className="btn btn--light" href={business.phoneHref}>
              <Icon name="phone" size={16} /> Entre em contato
            </a>
            <a className="btn btn--outline-light" href={maps.directions} target="_blank" rel="noopener noreferrer">
              <Icon name="route" size={16} /> Como chegar
            </a>
          </div>
          <p className="cta__phone">
            Telefone: <a href={business.phoneHref}>{business.phoneDisplay}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
