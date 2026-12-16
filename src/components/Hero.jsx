import { FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa'
import foto from '../assets/perolina.jpg'
import { imagens, contato, whatsappLink, unidades } from '../data/site'

export default function Hero() {
  return (
    <section id="inicio" className="hero parallax" style={{ backgroundImage: `url(${imagens.hero})` }}>
      <div className="hero__overlay" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow">Advocacia estratégica · {contato.oab}</p>
          <h1>
            Gestão do passivo bancário e defesa patrimonial
            <em> para empresas e produtores rurais em Mato Grosso</em>
          </h1>
          <p className="hero__lead">
            Auditoria de contratos, revisão de encargos, negociação com bancos e cooperativas e
            defesa em execuções — com estratégia definida antes de qualquer medida.
          </p>
          <div className="hero__actions">
            <a className="btn btn--gold" href={whatsappLink} target="_blank" rel="noreferrer">
              <FaWhatsapp /> Fale com o Escritório
            </a>
            <a className="btn btn--outline" href="#areas">Áreas de Atuação</a>
          </div>
          <p className="hero__cidades">
            <FaMapMarkerAlt /> {unidades.map((u) => u.nome).join(' • ')}
          </p>
        </div>
        <figure className="hero__foto">
          <img src={foto} alt={contato.titulo} width="640" height="640" />
          <figcaption>
            <strong>{contato.titulo}</strong>
            <span>Advogada · {contato.oab}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
