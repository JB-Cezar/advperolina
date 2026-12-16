import { imagens, whatsappLink } from '../data/site'

export default function Banner() {
  return (
    <section className="banner parallax" style={{ backgroundImage: `url(${imagens.banner})` }}>
      <div className="hero__overlay" />
      <div className="container banner__content">
        <p className="banner__title">Estratégia antes do processo.</p>
        <p className="banner__text">
          Cada caso é conduzido pessoalmente pela advogada responsável, com análise técnica e
          linguagem clara.
        </p>
        <a href={whatsappLink} target="_blank" rel="noreferrer" className="btn btn--gold">Vamos conversar</a>
      </div>
    </section>
  )
}
