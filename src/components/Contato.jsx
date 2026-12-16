import { useState } from 'react'
import { FaWhatsapp, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaRegClock, FaInstagram } from 'react-icons/fa'
import MapaUnidade from './MapaUnidade'
import { contato, unidades, whatsappLink, assuntos } from '../data/site'

// O formulário NÃO envia dados para servidor nenhum: ele monta a mensagem e abre o
// WhatsApp do escritório. Assim nenhum dado pessoal fica armazenado pelo site.
export default function Contato() {
  const [form, setForm] = useState({ nome: '', telefone: '', assunto: '', mensagem: '', aceite: false })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }))

  function enviar(e) {
    e.preventDefault()
    const texto = [
      contato.mensagemWhatsapp,
      '',
      `Nome: ${form.nome}`,
      `Telefone: ${form.telefone}`,
      form.assunto && `Assunto: ${form.assunto}`,
      form.mensagem && `Mensagem: ${form.mensagem}`,
    ].filter((l) => l !== false && l !== undefined && l !== '').join('\n')
    window.open(`https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(texto)}`, '_blank', 'noopener')
  }

  return (
    <section id="contato" className="section contato">
      <div className="container contato__grid">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Vamos conversar</h2>
          <p className="contato__intro">
            Envie sua mensagem e receba retorno em até 1 dia útil. Se preferir, fale agora pelo WhatsApp.
          </p>
          <ul className="contato__list">
            <li><FaWhatsapp aria-hidden="true" /> <a href={whatsappLink} target="_blank" rel="noreferrer">{contato.telefone} · WhatsApp</a></li>
            <li><FaPhoneAlt aria-hidden="true" /> <a href={`tel:+55${contato.telefoneFixo.replace(/\D/g, '')}`}>{contato.telefoneFixo}</a></li>
            <li><FaEnvelope aria-hidden="true" /> <a href={`mailto:${contato.email}`}>{contato.email}</a></li>
            {unidades.map((u) => (
              <li key={u.nome}><FaMapMarkerAlt aria-hidden="true" /> <span><strong>{u.nome}:</strong> {u.endereco}, {u.bairro.replace(' · ', ', ')}</span></li>
            ))}
            <li><FaRegClock aria-hidden="true" /> {contato.horario}</li>
            <li><FaInstagram aria-hidden="true" /> <a href={contato.instagram} target="_blank" rel="noreferrer">{contato.instagramUser}</a></li>
          </ul>
          <div className="contato__mapas">
            {unidades.map((u) => <MapaUnidade key={u.nome} unidade={u} />)}
          </div>
        </div>

        <form className="form" onSubmit={enviar}>
          <label>Nome<input type="text" name="nome" autoComplete="name" required value={form.nome} onChange={set('nome')} /></label>
          <label>Telefone (WhatsApp)<input type="tel" name="telefone" autoComplete="tel" required value={form.telefone} onChange={set('telefone')} /></label>
          <label>Assunto
            <select name="assunto" value={form.assunto} onChange={set('assunto')}>
              <option value="">Selecione</option>
              {assuntos.map((a) => <option key={a}>{a}</option>)}
            </select>
          </label>
          <label>Mensagem<textarea name="mensagem" rows="4" value={form.mensagem} onChange={set('mensagem')} /></label>
          <label className="form__aceite">
            <input type="checkbox" required checked={form.aceite} onChange={set('aceite')} />
            <span>
              Li e concordo com a <a href="#privacidade">Política de Privacidade</a> e autorizo o uso dos
              meus dados apenas para retorno deste contato, nos termos da Lei nº 13.709/2018 (LGPD).
            </span>
          </label>
          <button type="submit" className="btn btn--dark">Enviar mensagem</button>
          <p className="form__aviso">
            A mensagem é enviada pelo WhatsApp do escritório. Não envie documentos ou detalhes
            sigilosos por este formulário.
          </p>
        </form>
      </div>
    </section>
  )
}
