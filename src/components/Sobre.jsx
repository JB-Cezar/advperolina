import { imagens, contato } from '../data/site'

export default function Sobre() {
  return (
    <section id="sobre" className="section sobre">
      <div className="container sobre__grid">
        <div className="sobre__img">
          <img src={imagens.sobre} alt="Advogada analisando documentos" loading="lazy" />
          <div className="sobre__badge">
            <strong>+10</strong>
            <span>anos de experiência</span>
          </div>
        </div>
        <div>
          <p className="eyebrow">Sobre</p>
          <h2>{contato.nome}</h2>
          <p>
            Advogada inscrita na {contato.oab}, com atuação voltada a soluções jurídicas
            seguras e personalizadas. Cada cliente é atendido diretamente, com escuta
            atenta e acompanhamento em todas as etapas.
          </p>
          <p>
            Acreditamos que a advocacia vai além do processo: é sobre entender pessoas,
            prevenir conflitos e buscar o melhor resultado possível, sempre com ética e
            transparência.
          </p>
          <a className="btn btn--dark" href="#contato">Agende uma conversa</a>
        </div>
      </div>
    </section>
  )
}
