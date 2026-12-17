import { gardeningTopics } from '../data/site'
import './Gardening.css'

export default function Gardening() {
  return (
    <section id="jardinagem" className="garden" aria-labelledby="garden-title">
      <div className="garden__inner wrap">
        <div className="garden__copy">
          <p className="kicker reveal">Jardinagem</p>
          <h2 id="garden-title" className="reveal">
            Cultivar também é uma forma de <em>cuidar.</em>
          </h2>
          <p className="lead reveal">
            Ninguém nasce sabendo cuidar de plantas. Algumas ideias para começar, ou recomeçar, o seu cantinho verde.
          </p>

          <ol className="garden__topics">
            {gardeningTopics.map((t) => (
              <li key={t.title} className="reveal">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="garden__art">
          <figure className="garden__post garden__post--a reveal">
            <img
              src="images/arte-suculentas-1080.webp"
              srcSet="images/arte-suculentas-540.webp 540w, images/arte-suculentas-1080.webp 1080w"
              sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1100px) 46vw, 480px"
              width="1080"
              height="1080"
              loading="lazy"
              alt="Arte da Flora Recanto: Aposte em plantas fáceis de cultivar, com suculentas, plantas fáceis de cuidar, em vaso de barro"
            />
          </figure>
          <figure className="garden__post garden__post--b reveal" style={{ '--delay': '0.12s' }}>
            <img
              src="images/arte-kit-1080.webp"
              srcSet="images/arte-kit-540.webp 540w, images/arte-kit-1080.webp 1080w"
              sizes="(max-width: 560px) calc(100vw - 40px), (max-width: 1100px) 46vw, 340px"
              width="1080"
              height="1080"
              loading="lazy"
              alt="Arte da Flora Recanto: Tenha o seu próprio kit de jardinagem, com luvas, pá, ancinho e regador"
            />
          </figure>
        </div>
      </div>
    </section>
  )
}
