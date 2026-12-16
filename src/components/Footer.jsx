import logo from '../assets/logo.webp'
import { contato, unidades } from '../data/site'

const ano = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__marca">
            <img src={logo} alt="" width="56" height="41" />
            <span>{contato.marca}<small>{contato.subtitulo}</small></span>
          </div>
          <p>{contato.nomeCompleto}<br />Advogada · {contato.oab}</p>
        </div>
        <div>
          <h4>Unidades</h4>
          {unidades.map((u) => (
            <p key={u.nome}><strong>{u.nome}</strong><br />{u.endereco}<br />{u.bairro}</p>
          ))}
        </div>
        <div>
          <h4>Contato</h4>
          <p>
            {contato.telefone}<br />
            {contato.telefoneFixo}<br />
            <a href={`mailto:${contato.email}`}>{contato.email}</a><br />
            {contato.horarioCurto}<br />
            <a href={contato.instagram} target="_blank" rel="noreferrer">{contato.instagramUser}</a>
          </p>
        </div>
        <nav aria-label="Rodapé">
          <h4>Navegação</h4>
          <ul>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#areas">Áreas de atuação</a></li>
            <li><a href="#como-trabalho">Como trabalho</a></li>
            <li><a href="#onde-atuamos">Onde atuamos</a></li>
            <li><a href="#privacidade">Política de Privacidade</a></li>
            <li><a href="#cookies">Política de Cookies</a></li>
          </ul>
        </nav>
      </div>
      <div className="container footer__legal">
        <p>Conteúdo de caráter exclusivamente informativo, nos termos do Provimento nº 205/2021 do CFOAB.</p>
      </div>
      <p className="footer__copy">© {ano} {contato.nomeCompleto} · {contato.oab}. Todos os direitos reservados.</p>
    </footer>
  )
}
