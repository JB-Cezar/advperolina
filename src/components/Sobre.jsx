import foto from '../assets/perolina.webp'
import { contato, credenciais, atuacaoInstitucional, whatsappLink } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="credenciais">
        <div className="container credenciais__grid">
          {credenciais.map((c) => (
            <div key={c.titulo} className="credencial">
              <strong>{c.titulo}</strong>
              <span>{c.texto}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container sobre__grid section">
        <div className="sobre__foto">
          <img src={foto} alt={contato.nomeCompleto} loading="lazy" width="640" height="640" />
        </div>
        <div>
          <p className="eyebrow">Sobre o escritório</p>
          <h2>{contato.nomeCompleto}</h2>
          <p className="sobre__cargo">Advogada · {contato.oab}</p>
          <p>
            Natural de Rondonópolis e radicada em Cuiabá, atuo na advocacia com foco no Direito
            Bancário, na defesa patrimonial de empresas e produtores rurais e na assessoria
            jurídica a entidades do Terceiro Setor. Cada caso começa por uma análise documental
            completa e termina com uma estratégia escrita, explicada em linguagem clara.
          </p>
          <p>
            Adoto os princípios do Legal Design e do Visual Law: relatórios, linhas do tempo e
            quadros comparativos que permitem ao cliente compreender a sua situação jurídica e
            decidir com segurança.
          </p>
          <ul className="institucional">
            {atuacaoInstitucional.map((a) => (
              <li key={a.titulo}>
                <strong>{a.titulo}</strong>
                <span>{a.texto}</span>
              </li>
            ))}
          </ul>
          <div className="sobre__acoes">
            <a className="btn btn--gold" href={whatsappLink} target="_blank" rel="noreferrer">Agende uma conversa</a>
            <a className="link" href={contato.lattes} target="_blank" rel="noreferrer">Currículo Lattes</a>
          </div>
        </div>
      </div>
    </section>
  )
}
