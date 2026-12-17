import Icon from './Icon'
import { business, maps } from '../data/site'
import './Moments.css'

// Seção editorial com as artes de divulgação da própria Flora Recanto.
export default function Moments() {
  const sunday = business.hours.find((h) => h.days === 'Domingo')
  return (
    <section className="moments" aria-labelledby="moments-title">
      <div className="wrap">
        <header className="moments__head">
          <p className="kicker reveal">Flora Recanto por perto</p>
          <h2 id="moments-title" className="reveal">
            Venha ver de <em>perto.</em>
          </h2>
        </header>

        <div className="moments__grid">
          <figure className="moments__poster reveal">
            <img
              src="images/arte-domingos-1080.webp"
              srcSet="images/arte-domingos-640.webp 640w, images/arte-domingos-1080.webp 1080w"
              sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) 46vw, 40vw"
              width="1440"
              height="1576"
              loading="lazy"
              decoding="async"
              alt="Arte da Flora Recanto: Domingo também é dia de flores. Aberto aos domingos, das 8h às 12h, com foto da fachada da loja"
            />
          </figure>

          <figure className="moments__banner reveal" style={{ '--delay': '0.08s' }}>
            <img
              src="images/capa-natureza-851.webp"
              width="851"
              height="315"
              loading="lazy"
              decoding="async"
              alt="Capa da Flora Recanto: A natureza mais perto de você, com uma mulher lendo entre plantas em casa"
            />
          </figure>

          <figure className="moments__post reveal" style={{ '--delay': '0.12s' }}>
            <img
              src="images/arte-melhores-flores-1080.webp"
              srcSet="images/arte-melhores-flores-540.webp 540w, images/arte-melhores-flores-1080.webp 1080w"
              sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 900px) 50vw, 25vw"
              width="1080"
              height="1080"
              loading="lazy"
              decoding="async"
              alt="Arte da Flora Recanto: Aqui você encontra as melhores flores para o seu jardim, com uma cliente sorrindo entre vasos floridos"
            />
          </figure>

          <div className="moments__note reveal" style={{ '--delay': '0.16s' }}>
            <Icon name="calendar" size={26} />
            <h3>Domingo também é dia de flores.</h3>
            {sunday && (
              <p className="moments__hours">
                Aberto aos domingos, <strong>das {sunday.hours}</strong>.
              </p>
            )}
            <p className="moments__invite">Venha nos visitar e deixe seu domingo ainda mais florido.</p>
            <div className="moments__links">
              <a className="text-link" href={maps.directions} target="_blank" rel="noopener noreferrer">
                Como chegar <Icon name="arrow" size={15} />
              </a>
              <a className="text-link" href={business.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" size={15} /> {business.instagramHandle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
