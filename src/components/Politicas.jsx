import { useEffect, useState } from 'react'
import { HiX } from 'react-icons/hi'
import { contato } from '../data/site'
import { setCookieConsent, useCookieConsent } from '../hooks/useCookieConsent'

// Abre como janela quando o endereço termina em #privacidade ou #cookies.
// TEXTOS-MODELO: revisar com a Dra. Perolina antes de publicar.

function Privacidade() {
  return (
    <>
      <h2 id="politica-titulo">Política de Privacidade</h2>
      <p>
        Este site pertence a {contato.nomeCompleto} ({contato.oab}) e observa a Lei Geral de
        Proteção de Dados (Lei nº 13.709/2018).
      </p>
      <h3>Quais dados tratamos</h3>
      <p>
        O formulário de contato não armazena dados no site: ao enviar, a mensagem com nome,
        telefone, assunto e texto é aberta no WhatsApp do escritório. Esses dados, assim como os
        enviados por telefone ou e-mail, são usados apenas para retornar o contato e, se for o
        caso, prestar o atendimento jurídico, sob sigilo profissional.
      </p>
      <h3>Por quanto tempo</h3>
      <p>
        Os dados de contato são mantidos pelo tempo necessário ao atendimento e ao cumprimento de
        obrigações legais e profissionais.
      </p>
      <h3>Compartilhamento</h3>
      <p>
        Os dados não são vendidos nem cedidos a terceiros. O site utiliza serviços externos para
        fontes, imagens e mapas, descritos na Política de Cookies.
      </p>
      <h3>Seus direitos</h3>
      <p>
        Você pode solicitar confirmação, acesso, correção ou exclusão dos seus dados pelo e-mail{' '}
        <a href={`mailto:${contato.email}`}>{contato.email}</a>.
      </p>
    </>
  )
}

function Cookies() {
  const consent = useCookieConsent()
  return (
    <>
      <h2 id="politica-titulo">Política de Cookies</h2>
      <p>
        Este site não usa cookies próprios de publicidade nem de rastreamento. Alguns serviços
        de terceiros podem gravar cookies ou registrar dados técnicos (como endereço IP):
      </p>
      <ul>
        <li><strong>Google Maps</strong> — mapas das unidades. Só é carregado se você aceitar.</li>
        <li><strong>Google Fonts</strong> — fontes do site (não grava cookies).</li>
        <li><strong>Unsplash</strong> — imagem de fundo do topo (não grava cookies).</li>
      </ul>
      <p>
        Sua escolha fica salva apenas no seu navegador. Situação atual:{' '}
        <strong>{consent === 'aceito' ? 'cookies de terceiros aceitos' : consent === 'recusado' ? 'cookies de terceiros recusados' : 'nenhuma escolha feita'}</strong>.
      </p>
      <div className="politica__acoes">
        <button type="button" className="btn btn--dark" onClick={() => setCookieConsent('aceito')}>Aceitar</button>
        <button type="button" className="btn btn--line" onClick={() => setCookieConsent('recusado')}>Recusar</button>
      </div>
    </>
  )
}

const paginas = { '#privacidade': Privacidade, '#cookies': Cookies }

export default function Politicas() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const sync = () => setHash(window.location.hash)
    window.addEventListener('hashchange', sync)
    return () => window.removeEventListener('hashchange', sync)
  }, [])

  const Pagina = paginas[hash]

  useEffect(() => {
    if (!Pagina) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        history.replaceState(null, '', window.location.pathname)
        setHash('')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [Pagina])

  if (!Pagina) return null

  const close = () => {
    history.replaceState(null, '', window.location.pathname)
    setHash('')
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="politica-titulo" onClick={close}>
      <div className="modal__box" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={close} aria-label="Fechar"><HiX /></button>
        <Pagina />
      </div>
    </div>
  )
}
