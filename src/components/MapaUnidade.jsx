import { useCookieConsent, setCookieConsent } from '../hooks/useCookieConsent'
import { mapaEmbed, mapaLink } from '../data/site'

// O Google Maps grava cookies de terceiros: só carrega depois do consentimento.
export default function MapaUnidade({ unidade }) {
  const consent = useCookieConsent()

  if (consent === 'aceito') {
    return (
      <iframe
        className="mapa"
        title={`Mapa de ${unidade.nome}`}
        src={mapaEmbed(unidade.mapa)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    )
  }

  return (
    <div className="mapa mapa--bloqueado">
      <strong>Mapa de {unidade.nome}</strong>
      <span>O mapa do Google usa cookies de terceiros.</span>
      <button type="button" className="link" onClick={() => setCookieConsent('aceito')}>Carregar mapa</button>
      <a className="link" href={mapaLink(unidade.mapa)} target="_blank" rel="noreferrer">Abrir no Google Maps</a>
    </div>
  )
}
