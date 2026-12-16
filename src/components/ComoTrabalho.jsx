import { etapas, citacao, contato } from '../data/site'

export default function ComoTrabalho() {
  return (
    <section id="como-trabalho" className="section section--cream como">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Método</p>
          <h2>Como trabalho</h2>
          <p className="section__sub">Quatro etapas, com documentos que mostram onde você está e o que vem a seguir.</p>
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
        <blockquote className="citacao">
          <p>“{citacao}”</p>
          <cite>{contato.nomeCompleto}</cite>
        </blockquote>
      </div>
    </section>
  )
}
