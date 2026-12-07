import { artigos } from '../data/site'

export default function Artigos() {
  return (
    <section id="artigos" className="section artigos">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Artigos e Notícias</p>
          <h2>Conteúdo para você se informar</h2>
        </div>
        <div className="artigos__grid">
          {artigos.map((a) => (
            <article key={a.titulo} className="artigo">
              <span className="artigo__cat">{a.categoria}</span>
              <h3>{a.titulo}</h3>
              <p>{a.resumo}</p>
              <span className="artigo__link">Em breve</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
