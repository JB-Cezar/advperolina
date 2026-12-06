import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import { contato } from '../data/site'

export default function Contato() {
  return (
    <section id="contato" className="section contato">
      <div className="container contato__grid">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Vamos resolver juntos</h2>
          <p>
            Entre em contato e receba retorno em até 1 dia útil. Se preferir, fale agora
            mesmo pelo WhatsApp.
          </p>
          <ul className="contato__list">
            <li><FaWhatsapp /> <a href={`https://wa.me/${contato.whatsapp}`} target="_blank" rel="noreferrer">{contato.telefone}</a></li>
            <li><FaEnvelope /> <a href={`mailto:${contato.email}`}>{contato.email}</a></li>
            <li><FaMapMarkerAlt /> {contato.endereco}</li>
            <li><FaClock /> {contato.horario}</li>
          </ul>
        </div>

        <form className="contato__form" onSubmit={(e) => e.preventDefault()}>
          <label>Nome<input type="text" name="nome" required /></label>
          <label>Telefone<input type="tel" name="telefone" required /></label>
          <label>Assunto
            <select name="assunto" defaultValue="">
              <option value="" disabled>Selecione</option>
              <option>Família</option>
              <option>Inventário</option>
              <option>Consumidor</option>
              <option>Imobiliário</option>
              <option>Trabalhista</option>
              <option>Outro</option>
            </select>
          </label>
          <label>Mensagem<textarea name="mensagem" rows="4" /></label>
          <button type="submit" className="btn btn--dark">Enviar mensagem</button>
        </form>
      </div>
    </section>
  )
}
