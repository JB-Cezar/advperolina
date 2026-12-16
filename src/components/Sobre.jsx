import { diferenciais, contato } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="section sobre">
      <div className="container">
        <div className="sobre__intro">
          <p className="eyebrow">Quem somos</p>
          <h2>Advocacia estratégica para empresas que precisam reorganizar o crédito</h2>
          <p>
            Atuamos na defesa de empresas e empresários diante de bancos e cooperativas de
            crédito: auditoria de contratos, revisão de encargos, defesa em execuções e
            negociação do passivo. Também atendemos pessoas, famílias e entidades do Terceiro
            Setor nas demais áreas do escritório.
          </p>
          <p>
            Cada caso é conduzido pessoalmente pela advogada responsável,{' '}
            <strong>{contato.titulo}</strong> ({contato.oab}), com análise técnica e
            linguagem clara.
          </p>
        </div>
        <div className="sobre__diferenciais">
          {diferenciais.map((d) => (
            <div key={d.titulo} className="diferencial">
              <h3>{d.titulo}</h3>
              <p>{d.texto}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
