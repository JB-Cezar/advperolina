import { etapas } from '../data/site'

export default function ComoTrabalho() {
  return (
    <section id="como-trabalho" className="section como">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Como trabalho</p>
          <h2>Segurança jurídica em cada fase</h2>
        </div>
        <ol className="como__steps">
          {etapas.map((e, i) => (
            <li key={e.titulo} className="step">
              <span className="step__num">{i + 1}</span>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
