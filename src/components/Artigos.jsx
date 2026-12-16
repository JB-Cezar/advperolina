import { artigos } from '../data/site'

// Publicar apenas quando os textos completos estiverem prontos (ver App.jsx).
export default function Artigos() {
  return (
    <section id="artigos" className="section section--cream artigos">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Artigos</p>
          <h2>Conteúdo para você se informar</h2>
          <p className="section__sub">Textos informativos, sem caráter de consulta individual.</p>
        </div>
        <div className="artigos__grid">
          {artigos.map((a) => (
            <article key={a.titulo} className="artigo">
              <span className="artigo__cat">{a.categoria}</span>
              <h3>{a.titulo}</h3>
              <p>{a.resumo}</p>
              <span className="artigo__link">{a.leitura} →</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
