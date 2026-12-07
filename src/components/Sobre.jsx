import { FaMapMarkerAlt } from 'react-icons/fa'
import { imagens, contato } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="section sobre">
      <div className="container sobre__grid">
        <div className="sobre__img">
          <img src={imagens.sobre} alt="Análise de contratos e documentos" loading="lazy" />
          <div className="sobre__badge">
            <FaMapMarkerAlt />
            <span>{contato.cidades.map((c) => <b key={c}>{c}</b>)}</span>
          </div>
        </div>
        <div>
          <p className="eyebrow">Sobre o Escritório</p>
          <h2>{contato.nome}</h2>
          <p>
            Escritório de advocacia e consultoria com atuação em Direito Bancário e Terceiro
            Setor, atendendo pessoas físicas, produtores rurais, empresas e entidades sem
            fins lucrativos em Mato Grosso.
          </p>
          <p>
            Nosso trabalho é proteger o patrimônio de quem enfrenta cobranças, execuções e
            contratos abusivos, e dar segurança jurídica a ONGs, Fundações e Associações —
            sempre com ética, transparência e estratégia.
          </p>
          <a className="btn btn--dark" href="#contato">Agende uma conversa</a>
        </div>
      </div>
    </section>
  )
}
