import { useEffect, useState } from 'react'

// Consentimento de cookies de terceiros (Google Maps).
// Valores: null (ainda não escolheu), 'aceito' ou 'recusado'.
const KEY = 'cookies-consent'
const EVENT = 'cookies-consent-change'

function read() {
  try { return localStorage.getItem(KEY) } catch { return null }
}

export function setCookieConsent(value) {
  try { localStorage.setItem(KEY, value) } catch { /* navegador sem storage: vale só nesta visita */ }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: value }))
}

export function useCookieConsent() {
  const [consent, setConsent] = useState(read)
  useEffect(() => {
    const onChange = (e) => setConsent(e.detail)
    window.addEventListener(EVENT, onChange)
    return () => window.removeEventListener(EVENT, onChange)
  }, [])
  return consent
}
