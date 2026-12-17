import { useRef, useState } from 'react'
import Icon from './Icon'
import { sunFlowers } from '../data/site'
import './SunFlowers.css'

export default function SunFlowers() {
  const [active, setActive] = useState(0)
  const dialogRef = useRef(null)
  const flower = sunFlowers[active]

  const openArt = () => dialogRef.current?.showModal()
  const closeArt = () => dialogRef.current?.close()

  return (
    <section id="dicas" className="sun" aria-labelledby="sun-title">
      <div className="wrap">
        <header className="sun__head">
          <p className="kicker sun__kicker reveal">
            <Icon name="sun" size={16} /> Dicas e inspirações
          </p>
          <h2 id="sun-title" className="reveal">
            Flores que florescem <em>sob o sol.</em>
          </h2>
          <p className="sun__lead reveal">
            Descubra espécies que adoram ambientes ensolarados e trazem mais cor e vida para o seu jardim. Dez
            flores que gostam de sol, com as dicas da Dona Ivete.
          </p>
        </header>

        <div className="sun__body">
          <article className="sun__spot reveal" aria-live="polite">
            <div className="sun__spot-img">
              <img
                key={flower.image}
                src={flower.image}
                width="360"
                height="360"
                loading="lazy"
                decoding="async"
                alt={`Ilustração de ${flower.name} (${flower.latin}), flor que gosta de sol pleno`}
              />
            </div>
            <div className="sun__spot-text">
              <span className="sun__num">{String(active + 1).padStart(2, '0')} de 10</span>
              <h3>{flower.name}</h3>
              <p className="sun__latin">{flower.latin}</p>
              <p className="sun__tip">“{flower.tip}”</p>
            </div>
          </article>

          <div className="sun__side">
            <ul className="sun__list" aria-label="Escolha uma flor">
              {sunFlowers.map((f, i) => (
                <li key={f.name}>
                  <button
                    type="button"
                    aria-pressed={i === active}
                    onClick={() => setActive(i)}
                    className="sun__item"
                  >
                    <img src={f.thumb} width="56" height="56" alt="" loading="lazy" decoding="async" />
                    <span>
                      <strong>{f.name}</strong>
                      <em>{f.latin}</em>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="sun__actions">
              <a className="btn btn--light" href="#jardinagem">
                Explore nossas dicas <Icon name="arrow" size={16} />
              </a>
              <button type="button" className="btn btn--outline-light" onClick={openArt}>
                <Icon name="expand" size={16} /> Ver a arte original
              </button>
            </div>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        className="art-dialog"
        aria-label="Arte 10 Flores que Adoram Sol o Dia Inteiro"
        onClick={(e) => e.target === dialogRef.current && closeArt()}
      >
        <button type="button" className="art-dialog__close" onClick={closeArt}>
          <Icon name="close" size={22} />
          <span className="sr-only">Fechar</span>
        </button>
        <img
          src="images/arte-flores-sol-1402.webp"
          srcSet="images/arte-flores-sol-700.webp 700w, images/arte-flores-sol-1402.webp 1402w"
          sizes="(max-width: 760px) 92vw, 680px"
          width="1402"
          height="1753"
          loading="lazy"
          alt="Arte da Flora Recanto: 10 flores que adoram sol o dia inteiro, com primavera, onze-horas, hibisco, alamanda, ixora, girassol, zínia, cosmos, vinca e russélia, e a Dona Ivete dando a dica."
        />
      </dialog>
    </section>
  )
}
