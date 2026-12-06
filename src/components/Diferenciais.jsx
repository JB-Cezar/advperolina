import { diferenciais } from '../data/site'

export default function Diferenciais() {
  return (
    <section id="diferenciais" className="section diferenciais">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Por que me contratar</p>
          <h2>Compromisso com o seu caso</h2>
        </div>
        <div className="diferenciais__grid">
          {diferenciais.map((d, i) => (
            <div key={d.titulo} className="diferencial">
              <span className="diferencial__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
