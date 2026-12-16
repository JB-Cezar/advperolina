import { useCookieConsent, setCookieConsent } from '../hooks/useCookieConsent'

export default function CookieBanner() {
  const consent = useCookieConsent()
  if (consent) return null
  return (
    <div className="cookie" role="region" aria-label="Aviso de cookies">
      <p>
        Usamos serviços de terceiros, como o Google Maps, que podem gravar cookies. Veja a{' '}
        <a href="#cookies">Política de Cookies</a>.
      </p>
      <div className="cookie__acoes">
        <button type="button" className="btn btn--line btn--sm" onClick={() => setCookieConsent('recusado')}>Recusar</button>
        <button type="button" className="btn btn--gold btn--sm" onClick={() => setCookieConsent('aceito')}>Aceitar</button>
      </div>
    </div>
  )
}
