import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import logo from '../assets/logo.png'
import { contato, areas } from '../data/site'

const ano = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <img className="footer__logo" src={logo} alt="" />
          <p className="footer__brand">{contato.nome}</p>
          <p className="footer__sub">{contato.subtitulo} · {contato.oab}</p>
          <div className="footer__social">
            <a href={contato.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
        <div>
          <h4>Áreas de Atuação</h4>
          <ul>{areas.map((a) => <li key={a.titulo}><a href="#areas">{a.titulo}</a></li>)}</ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li>{contato.telefone}</li>
            <li>{contato.email}</li>
            {contato.cidades.map((c) => <li key={c}>{c}</li>)}
            <li>{contato.horario}</li>
          </ul>
        </div>
      </div>
      <p className="footer__copy">© {ano} {contato.nome} — Todos os direitos reservados.</p>
    </footer>
  )
}
