import { useEffect, useRef, useState } from 'react'
import Logo from './Logo'
import Icon from './Icon'
import { business, nav } from '../data/site'
import { useScrolled } from '../hooks/useScrolled'
import './Header.css'

export default function Header() {
  const scrolled = useScrolled()
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    for (const id of ['conteudo', 'rodape']) {
      const el = document.getElementById(id)
      if (el) el.inert = open
    }
    if (!open) return
    panelRef.current?.querySelector('a')?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1081px)')
    const close = () => mq.matches && setOpen(false)
    mq.addEventListener('change', close)
    return () => mq.removeEventListener('change', close)
  }, [])

  // Links do menu mobile: fecha o menu, libera a rolagem e só então rola até a seção
  // (com o menu aberto o body está travado e a âncora nativa pararia no meio do caminho).
  const goTo = (e, id) => {
    e.preventDefault()
    setOpen(false)
    document.body.style.overflow = ''
    for (const el of [document.getElementById('conteudo'), document.getElementById('rodape')]) {
      if (el) el.inert = false
    }
    const target = document.getElementById(id)
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
      target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
      history.replaceState(null, '', `#${id}`)
    })
  }

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__bar wrap">
        <a href="#inicio" className="header__brand" aria-label="Flora Recanto, voltar ao início">
          <Logo tone={open ? 'light' : 'dark'} compact={scrolled} />
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          <ul>
            {nav.slice(1).map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <a className="btn header__cta" href={business.phoneHref}>
          <Icon name="phone" size={16} />
          <span>Consulte produtos</span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="header__toggle"
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
          <Icon name={open ? 'close' : 'menu'} size={26} />
        </button>
      </div>

      <div id="menu-mobile" ref={panelRef} className="mobile-menu" hidden={!open}>
        <nav aria-label="Navegação principal (celular)">
          <ol>
            {nav.map((item, i) => (
              <li key={item.id} style={{ '--i': i }}>
                <a href={`#${item.id}`} onClick={(e) => goTo(e, item.id)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="mobile-menu__foot">
          <a className="btn btn--light" href={business.phoneHref}>
            <Icon name="phone" size={16} /> {business.phoneDisplay}
          </a>
          <a className="mobile-menu__social" href={business.facebook} target="_blank" rel="noopener noreferrer">
            <Icon name="facebook" size={18} filled /> Facebook
          </a>
          <a className="mobile-menu__social" href={business.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" size={18} /> Instagram
          </a>
          <p>
            {business.address.street} · {business.address.district}
            <br />
            {business.address.city} - {business.address.state}
          </p>
        </div>
      </div>
    </header>
  )
}
