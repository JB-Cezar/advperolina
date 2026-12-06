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
        <p className="eyebrow">Advocacia estratégica e humanizada</p>
        <h1>
          Seus direitos defendidos <em>com dedicação</em> e responsabilidade.
        </h1>
        <p className="hero__lead">
          Atendimento próximo, linguagem clara e atuação firme para resolver o seu caso.
        </p>
        <div className="hero__actions">
          <a className="btn btn--gold" href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noreferrer">
            Fale pelo WhatsApp
          </a>
          <a className="btn btn--outline" href="#areas">
            Áreas de atuação
          </a>
        </div>
      </div>
    </section>
  )
}
