import mapa from '../assets/mapa-atuacao.webp'
import { atuacao, unidades } from '../data/site'

export default function OndeAtuamos() {
  return (
    <section id="onde-atuamos" className="section section--dark onde">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--light">Onde atuamos</p>
          <h2>Presença no Centro-Oeste, Sul e Sudeste</h2>
        </div>
        <div className="onde__grid">
          <img
            className="onde__mapa"
            src={mapa}
            alt="Mapa de atuação: MT, MS, GO, SP, PR e SC em dourado. Unidades em Cuiabá (sede) e Primavera do Leste; cidades de atuação em Rondonópolis, Poxoréu, Pedra Preta, Nova Galileia, Goiânia, Chapadão do Sul, Paraíso das Águas, Campo Grande, São Paulo, Curitiba e Santa Catarina."
            loading="lazy"
            width="1238"
            height="952"
          />
          <div className="onde__info">
            {unidades.map((u) => (
              <div key={u.nome} className="onde__unidade">
                <strong>{u.tipo === 'Sede' ? `Sede · ${u.nome}` : u.nome}</strong>
                <span>{u.endereco}<br />{u.bairro}</span>
              </div>
            ))}
            {atuacao.map((a) => (
              <div key={a.estado} className="onde__estado">
                <h3>{a.estado}</h3>
                <p>{a.cidades}</p>
              </div>
            ))}
            <p className="onde__nota">Atuação em processo eletrônico nos tribunais de todo o país.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
