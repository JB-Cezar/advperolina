import { PiCheckCircle } from 'react-icons/pi'
import { passivo, whatsappLink } from '../data/site'

export default function Especialidade() {
  return (
    <section id="passivo" className="section especialidade">
      <div className="container especialidade__grid">
        <div>
          <p className="eyebrow">Especialidade</p>
          <h2>Gestão Estratégica do Passivo Bancário</h2>
          <p className="especialidade__lead">
            Gestão jurídica e reestruturação preventiva das operações junto aos bancos, para
            preservar a adimplência, as linhas subsidiadas, o patrimônio da empresa e dos
            garantidores e a continuidade da atividade.
          </p>
          <div className="especialidade__servicos">
            {passivo.servicos.map((s) => (
              <div key={s.titulo} className="servico">
                <h3>{s.titulo}</h3>
                <p>{s.texto}</p>
              </div>
            ))}
          </div>
        </div>
        <aside className="especialidade__box">
          <h3>O que costumamos analisar nos contratos</h3>
          <ul>
            {passivo.pontos.map((p) => (
              <li key={p}><PiCheckCircle aria-hidden="true" /> {p}</li>
            ))}
          </ul>
          <a className="btn btn--gold" href={whatsappLink} target="_blank" rel="noreferrer">
            Quero uma análise
          </a>
        </aside>
      </div>
    </section>
  )
}
