import logo from '../assets/logo.webp'

// Miniaturas ilustrativas (sem dados de clientes). A advogada pode fornecer páginas reais
// de modelos, desde que sem nenhum dado de cliente, processo ou valor.
function Doc({ tipo, faixa, children }) {
  return (
    <div className="doc" aria-hidden="true">
      <div className="doc__head"><img src={logo} alt="" width="22" height="16" />{tipo}</div>
      <div className="doc__faixa">{faixa}</div>
      {children}
    </div>
  )
}
const Linhas = ({ n = 2, curta }) => (
  <>{Array.from({ length: n }, (_, i) => <span key={i} className={`doc__linha ${curta && i === n - 1 ? 'doc__linha--curta' : ''}`} />)}</>
)
const Tabela = ({ cols = 3, rows = 3 }) => (
  <div className="doc__tabela" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
    {Array.from({ length: cols }, (_, i) => <span key={`h${i}`} className="th" />)}
    {Array.from({ length: cols * rows }, (_, i) => <span key={i} />)}
  </div>
)
const Timeline = ({ n }) => (
  <div className="doc__timeline">{Array.from({ length: n }, (_, i) => <span key={i} />)}</div>
)

export default function VisualLaw() {
  return (
    <section id="visual-law" className="section section--cream visual">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow">Legal Design · Visual Law</p>
          <h2>Documentos feitos para serem entendidos</h2>
          <p className="section__sub">Exemplos ilustrativos do formato dos materiais entregues. Sem dados de clientes.</p>
        </div>
        <div className="visual__grid">
          <figure>
            <Doc tipo="Relatório de diagnóstico" faixa="Mapa do passivo">
              <Linhas n={2} curta />
              <Tabela />
              <div className="doc__nota"><Linhas n={2} curta /></div>
            </Doc>
            <figcaption><strong>Relatórios com quadros</strong>Contratos, saldos e prazos lado a lado</figcaption>
          </figure>
          <figure>
            <Doc tipo="Plano de trabalho" faixa="Linha do tempo">
              <Timeline n={4} />
              <Linhas n={3} curta />
              <Timeline n={3} />
            </Doc>
            <figcaption><strong>Linhas do tempo</strong>Cada etapa com o que será feito e quando</figcaption>
          </figure>
          <figure>
            <Doc tipo="Parecer" faixa="Alternativas">
              <Tabela cols={2} rows={3} />
              <div className="doc__nota"><Linhas n={1} /></div>
              <Linhas n={2} curta />
            </Doc>
            <figcaption><strong>Comparativos e destaques</strong>Caminhos possíveis com riscos e custos</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
