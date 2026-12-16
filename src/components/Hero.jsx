import foto from '../assets/perolina.webp'
import { contato, whatsappLink } from '../data/site'

// Estátua da Justiça como fundo fixo (parallax)
const textura = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=75&fm=webp'

export default function Hero() {
  return (
    <section id="inicio" className="hero parallax" style={{ backgroundImage: `url(${textura})` }}>
      <div className="hero__overlay" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light">Direito Bancário · Agronegócio · Empresarial · Terceiro Setor</p>
          <h1>
            Segurança jurídica para quem <em>produz, empreende</em> e cuida de pessoas.
          </h1>
          <p className="hero__lead">
            Gestão do passivo bancário, defesa patrimonial e assessoria jurídica para empresas,
            produtores rurais, famílias e entidades do Terceiro Setor, com documentos claros e
            estratégia explicada em linguagem simples.
          </p>
          <div className="hero__actions">
            <a className="btn btn--gold" href={whatsappLink} target="_blank" rel="noreferrer">Fale com o escritório</a>
            <a className="btn btn--outline" href="#areas">Conheça as áreas</a>
          </div>
          <ul className="hero__tags">
            <li>Cuiabá/MT</li>
            <li>Primavera do Leste/MT</li>
            <li>Atendimento presencial e on-line</li>
          </ul>
        </div>
        <figure className="foto-card">
          <img src={foto} alt={`${contato.nomeCompleto}, advogada`} width="640" height="640" />
          <figcaption>
            <strong>{contato.nomeCompleto}</strong>
            <span>Advogada · {contato.oab}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
