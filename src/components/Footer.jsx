import { useEffect, useState } from 'react'
import Icon from './Icon'
import Logo from './Logo'
import { Hours } from './Location'
import { business, credits, maps, nav } from '../data/site'
import './Footer.css'

export default function Footer() {
  const { address } = business
  // Ano do build no HTML pré-renderizado; atualizado no navegador sem quebrar a hidratação.
  const [year, setYear] = useState(__BUILD_YEAR__)
  useEffect(() => setYear(new Date().getFullYear()), [])
  return (
    <footer id="rodape" className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo tone="light" />
            <p>
              Floricultura e viveiro de plantas ornamentais e frutíferas em São Carlos, com flores e acessórios para
              jardinagem.
            </p>
            <p className="footer__tagline">{business.tagline}</p>
          </div>

          <nav className="footer__col" aria-label="Rodapé">
            <h2>Navegação</h2>
            <ul>
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`}>{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h2>Visite</h2>
            <address>
              {address.street}
              <br />
              {address.district}
              <br />
              {address.city} - {address.state}
              <br />
              CEP {address.zip}
            </address>
            <a className="footer__link" href={maps.directions} target="_blank" rel="noopener noreferrer">
              <Icon name="route" size={16} /> Como chegar
            </a>
          </div>

          <div className="footer__col">
            <h2>Contato</h2>
            <a className="footer__phone" href={business.phoneHref}>
              <Icon name="phone" size={16} /> {business.phoneDisplay}
            </a>
            <a className="footer__link" href={business.instagram} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={16} /> Instagram
            </a>
            <a className="footer__link" href={business.facebook} target="_blank" rel="noopener noreferrer">
              <Icon name="facebook" size={16} filled /> Facebook
            </a>
            <h2 className="footer__sub">Horários</h2>
            <Hours tone="light" />
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {business.legalName}. Todos os direitos reservados.
          </p>
          <div className="footer__meta">
            {credits.show && (
              <p className="footer__credit">
                Desenvolvido por{' '}
                {credits.url ? (
                  <a href={credits.url} target="_blank" rel="noopener noreferrer">
                    {credits.name}
                  </a>
                ) : (
                  <span>{credits.name}</span>
                )}
              </p>
            )}
            <a href="#inicio" className="footer__top-link">
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
