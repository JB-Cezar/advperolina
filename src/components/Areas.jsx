import { PiBuildings, PiUsersThree, PiHandHeart } from 'react-icons/pi'
import { publicos } from '../data/site'

const icones = { building: PiBuildings, family: PiUsersThree, people: PiHandHeart }

export default function Areas() {
  return (
    <section id="areas" className="section areas">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Áreas de Atuação</p>
          <h2>Para quem atuamos</h2>
        </div>
        <div className="areas__grid">
          {publicos.map((p) => {
            const Icone = icones[p.icone]
            return (
              <article key={p.titulo} className="publico">
                <Icone className="publico__icon" aria-hidden="true" />
                <h3>{p.titulo}</h3>
                <p>{p.texto}</p>
                <ul>
                  {p.areas.map((a) => <li key={a}>{a}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
