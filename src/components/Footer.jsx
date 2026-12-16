import { FaInstagram, FaWhatsapp } from 'react-icons/fa'
import logo from '../assets/logo.png'
import { contato, unidades, publicos, whatsappLink } from '../data/site'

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
            <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp /></a>
          </div>
        </div>
        <div>
          <h4>Áreas de Atuação</h4>
          <ul>{publicos.map((p) => <li key={p.titulo}><a href="#areas">{p.titulo}</a></li>)}</ul>
          <h4 className="footer__h4-gap">Contato</h4>
          <ul>
            <li>{contato.telefone} (WhatsApp)</li>
            <li>{contato.telefoneFixo}</li>
            <li>{contato.email}</li>
          </ul>
        </div>
        <div>
          <h4>Endereços</h4>
          <ul className="footer__enderecos">
            {unidades.map((u) => (
              <li key={u.nome}>
                <strong>{u.nome} ({u.tipo.toLowerCase()})</strong>
                {u.endereco}<br />{u.cidade}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>Conteúdo de caráter exclusivamente informativo, nos termos do Provimento nº 205/2021 do Conselho Federal da OAB.</p>
        <a href="#privacidade">Política de Privacidade</a>
      </div>
      <p className="footer__copy">© {ano} {contato.nome} — Advocacia · {contato.oab} — Todos os direitos reservados.</p>
    </footer>
  )
}
