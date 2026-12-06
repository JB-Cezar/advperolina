import { imagens } from '../data/site'

export default function Banner() {
  return (
    <section className="banner parallax" style={{ backgroundImage: `url(${imagens.banner})` }}>
      <div className="hero__overlay" />
      <div className="container banner__content">
        <blockquote>“A justiça não é apenas um ideal — é um direito de todos.”</blockquote>
        <a href="#contato" className="btn btn--gold">Vamos conversar</a>
      </div>
    </section>
  )
}
