import { PiBuildings, PiHeart, PiSparkle } from 'react-icons/pi'
import { publicos } from '../data/site'

const icones = { building: PiBuildings, heart: PiHeart, sparkle: PiSparkle }

// Estátua da Justiça como fundo fixo (parallax), a mesma imagem da abertura antiga
const fundo = 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=75&fm=webp'

export default function Areas() {
  return (
    <section id="areas" className="section section--dark areas parallax" style={{ backgroundImage: `url(${fundo})` }}>
      <div className="areas__overlay" />
      <div className="container areas__inner">
        <div className="section__head">
          <p className="eyebrow eyebrow--light">Áreas de atuação</p>
          <h2>Como posso ajudar</h2>
          <p className="section__sub">Escolha o perfil que mais se aproxima da sua necessidade.</p>
        </div>
        <div className="areas__grid">
          {publicos.map((p) => {
            const Icone = icones[p.icone]
            return (
              <article key={p.titulo} className="publico">
                <span className="publico__icon"><Icone aria-hidden="true" /></span>
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                <ul>{p.areas.map((a) => <li key={a}>{a}</li>)}</ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
