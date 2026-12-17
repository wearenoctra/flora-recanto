import Icon from './Icon'
import { business, maps } from '../data/site'
import './Location.css'

export function Hours({ tone = 'dark' }) {
  const note = business.hours.length
    ? business.hoursNote
    : 'Horários em atualização. Ligue para confirmar antes da sua visita.'
  return (
    <div className={`hours hours--${tone}`}>
      {business.hours.length > 0 && (
        <dl>
          {business.hours.map((h) => (
            <div key={h.days}>
              <dt>{h.days}</dt>
              <dd>{h.hours}</dd>
            </div>
          ))}
        </dl>
      )}
      {note && <p className="hours-note">{note}</p>}
    </div>
  )
}

export default function Location() {
  const { address } = business
  return (
    <section id="contato" className="loc" aria-labelledby="loc-title">
      <div className="loc__inner wrap">
        <div className="loc__info">
          <p className="kicker reveal">Contato e localização em São Carlos</p>
          <h2 id="loc-title" className="reveal">
            Visite a Flora <em>Recanto.</em>
          </h2>

          <ul className="loc__list reveal">
            <li>
              <Icon name="pin" size={20} />
              <div>
                <h3>Endereço</h3>
                <address>
                  {address.street}
                  <br />
                  {address.district}, {address.city} - {address.state}
                  <br />
                  CEP {address.zip}
                </address>
                <a className="text-link" href={maps.directions} target="_blank" rel="noopener noreferrer">
                  Traçar rota no Google Maps <Icon name="arrow" size={15} />
                </a>
              </div>
            </li>
            <li>
              <Icon name="phone" size={20} />
              <div>
                <h3>Telefone</h3>
                <a className="loc__phone" href={business.phoneHref}>
                  {business.phoneDisplay}
                </a>
              </div>
            </li>
            <li>
              <Icon name="clock" size={20} />
              <div>
                <h3>Horário de funcionamento</h3>
                <Hours />
              </div>
            </li>
            <li>
              <Icon name="heart" size={20} />
              <div>
                <h3>Redes sociais</h3>
                <div className="loc__social">
                  <a className="text-link" href={business.instagram} target="_blank" rel="noopener noreferrer">
                    <Icon name="instagram" size={16} /> {business.instagramHandle}
                  </a>
                  <a className="text-link" href={business.facebook} target="_blank" rel="noopener noreferrer">
                    <Icon name="facebook" size={16} filled /> Floricultura Flora Recanto
                  </a>
                </div>
              </div>
            </li>
          </ul>
        </div>

        <div className="loc__visual">
          <figure className="loc__store reveal">
            <img
              src="images/fachada-1440.webp"
              srcSet="images/fachada-720.webp 720w, images/fachada-1440.webp 1440w"
              sizes="(max-width: 900px) 100vw, 58vw"
              width="1440"
              height="560"
              loading="lazy"
              decoding="async"
              alt="Fachada da Flora Recanto, com o letreiro verde e a loja aberta cheia de plantas e flores em vasos"
            />
          </figure>
          <div className="loc__map reveal">
            <div className="loc__map-frame">
              <div className="loc__map-fallback" aria-hidden="true">
                <Icon name="pin" size={32} />
                <span>{address.street}</span>
              </div>
              <iframe
                title={`Mapa: ${business.legalName}, ${address.street}, ${address.city}`}
                src={maps.embed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="loc__map-bar">
              <a className="text-link" href={maps.place} target="_blank" rel="noopener noreferrer">
                Abrir no Google Maps <Icon name="arrow" size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
