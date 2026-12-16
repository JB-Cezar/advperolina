import { useEffect, useState } from 'react'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import logo from '../assets/logo.webp'
import { contato, whatsappLink } from '../data/site'

const links = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas' },
  { href: '#como-trabalho', label: 'Como trabalho' },
  { href: '#onde-atuamos', label: 'Onde atuamos' },
  { href: '#contato', label: 'Contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'navbar--solid' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width="56" height="41" />
          <span>
            {contato.marca}
            <small>{contato.subtitulo} · {contato.oab}</small>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Principal">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a className="btn btn--gold navbar__cta" href={whatsappLink} target="_blank" rel="noreferrer">
            Fale com o escritório
          </a>
        </nav>

        <button
          className="navbar__toggle"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>
    </header>
  )
}
