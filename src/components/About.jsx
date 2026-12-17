import Icon from './Icon'
import { business } from '../data/site'
import './About.css'

const pillars = [
  { title: 'Viveiro', text: 'Plantas ornamentais e frutíferas para jardins, quintais, varandas e interiores.' },
  { title: 'Floricultura', text: 'Flores para presentear, decorar e celebrar.' },
  { title: 'Jardinagem', text: 'Acessórios e ferramentas de jardinagem para cuidar de tudo isso.' },
]

export default function About() {
  return (
    <section id="floricultura" className="about" aria-labelledby="about-title">
      <div className="about__inner wrap">
        <figure className="about__portrait reveal">
          {/* Substitua por images/dona-ivete-foto.webp quando a fotografia oficial estiver disponível */}
          <img
            src="images/dona-ivete-386.webp"
            width="386"
            height="578"
            loading="lazy"
            alt="Dona Ivete, com avental verde da Flora Recanto, apontando para cima como quem dá uma dica"
          />
          <figcaption>
            <span className="about__sign">Dica da Dona Ivete</span>
            Quem assina as dicas de cultivo da Flora Recanto.
          </figcaption>
        </figure>

        <div className="about__copy">
          <p className="kicker reveal">A floricultura</p>
          <h2 id="about-title" className="reveal">
            Floricultura e viveiro, <em>na Vila Boa Vista.</em>
          </h2>
          <div className="about__text reveal">
            <p>
              A Flora Recanto é uma <strong>floricultura e viveiro de plantas em São Carlos</strong>, na Avenida
              Henrique Gregori, 209. Flores, mudas e acessórios ficam reunidos no mesmo endereço, para você escolher
              vendo de perto.
            </p>
            <p>
              Venha escolher com calma a planta certa para a luz, o espaço e a rotina da sua casa. E, para quem está
              começando, as dicas de cultivo da Dona Ivete ajudam no primeiro passo.
            </p>
          </div>

          <dl className="about__pillars">
            {pillars.map((p, i) => (
              <div key={p.title} className="reveal" style={{ '--delay': `${i * 0.08}s` }}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>

          <a className="text-link reveal" href={business.facebook} target="_blank" rel="noopener noreferrer">
            Acompanhe no Facebook <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}
