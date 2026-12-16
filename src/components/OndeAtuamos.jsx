import mapa from '../assets/mapa-atuacao.png'
import { atuacao } from '../data/site'

export default function OndeAtuamos() {
  return (
    <section id="onde-atuamos" className="section onde">
      <div className="container onde__grid">
        <img
          className="onde__mapa"
          src={mapa}
          alt="Mapa do Brasil com MT, MS, GO, SP, PR e SC destacados; sede em Cuiabá e escritório em Primavera do Leste"
          loading="lazy"
          width="1110"
          height="1181"
        />
        <div>
          <p className="eyebrow">Onde atuamos</p>
          <h2>Presença no <em>Centro-Oeste</em>, no Sul e no Sudeste</h2>
          <div className="onde__lista">
            {atuacao.map((a) => (
              <div key={a.estado} className="onde__item">
                <h3>
                  {a.estado}
                  {a.destaque && <small>{a.destaque}</small>}
                </h3>
                <p>{a.cidades}</p>
              </div>
            ))}
          </div>
          <p className="onde__nota">
            <strong>Processo eletrônico:</strong> atuação em todos os tribunais do país.
          </p>
        </div>
      </div>
    </section>
  )
}
