import { FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa'
import logo from '../assets/logo.png'
import { imagens, contato } from '../data/site'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="hero parallax"
      style={{ backgroundImage: `url(${imagens.hero})` }}
    >
      <div className="hero__overlay" />
      <div className="container hero__content">
        <img className="hero__logo" src={logo} alt="Logo Dra. Perolina Crescêncio" />
        <p className="hero__name">{contato.nome}</p>
        <p className="hero__sub">{contato.subtitulo}</p>

        <h1>
          Soluções jurídicas em <em>Direito Bancário e Terceiro Setor</em>
        </h1>
        <p className="hero__lead">
          Defesa estratégica do devedor, gestão do passivo bancário e assessoria jurídica
          especializada para entidades do Terceiro Setor (ONGs, Fundações e Associações).
        </p>
        <div className="hero__actions">
          <a className="btn btn--gold" href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noreferrer">
            <FaWhatsapp /> Fale com o Escritório
          </a>
          <a className="btn btn--outline" href="#areas">
            Áreas de Atuação
          </a>
        </div>
        <p className="hero__cidades">
          <FaMapMarkerAlt /> {contato.cidades.join(' • ')}
        </p>
      </div>
    </section>
  )
}
