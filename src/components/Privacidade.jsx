import { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { contato } from '../data/site'

// Abre quando o endereço termina em #privacidade (link no rodapé).
// TEXTO-MODELO: revisar com a Dra. Perolina antes de publicar.
export default function Privacidade() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === '#privacidade')
    sync()
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  function close() {
    history.replaceState(null, '', window.location.pathname)
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="priv-title" onClick={close}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={close} aria-label="Fechar"><HiX /></button>
        <h2 id="priv-title">Política de Privacidade</h2>
        <p>
          Este site pertence a {contato.titulo} ({contato.oab}) e respeita a Lei Geral de
          Proteção de Dados (Lei nº 13.709/2018).
        </p>
        <h3>Quais dados coletamos</h3>
        <p>
          Este site não possui formulários nem cadastro e não coleta dados pessoais
          diretamente. Quando você entra em contato por WhatsApp, telefone ou e-mail, as
          informações que você enviar são usadas apenas para responder e prestar o atendimento
          jurídico solicitado, sob sigilo profissional.
        </p>
        <h3>Serviços de terceiros</h3>
        <p>
          Para exibir fontes, imagens e mapas, o site utiliza serviços de terceiros (Google
          Fonts, Google Maps e Unsplash), que podem registrar dados técnicos de acesso, como
          endereço IP e navegador, conforme as políticas de privacidade de cada um.
        </p>
        <h3>Seus direitos</h3>
        <p>
          Você pode solicitar a qualquer momento a confirmação, correção ou exclusão dos seus
          dados pelo e-mail <a href={`mailto:${contato.email}`}>{contato.email}</a>.
        </p>
      </div>
    </div>
  )
}
