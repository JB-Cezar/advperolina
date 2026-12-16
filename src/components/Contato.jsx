import { FaWhatsapp, FaEnvelope, FaPhoneAlt, FaInstagram, FaMapMarkerAlt } from 'react-icons/fa'
import { contato, unidades, whatsappLink, mapaLink, mapaEmbed } from '../data/site'

export default function Contato() {
  return (
    <section id="contato" className="section contato">
      <div className="container">
        <div className="contato__top">
          <div>
            <p className="eyebrow">Contato</p>
            <h2>Estamos do seu lado. Conte conosco!</h2>
            <p>Fale diretamente com o escritório pelo canal de sua preferência.</p>
            <a className="btn btn--whats" href={whatsappLink} target="_blank" rel="noreferrer">
              <FaWhatsapp /> Conversar no WhatsApp
            </a>
          </div>
          <ul className="contato__list">
            <li><FaWhatsapp aria-hidden="true" /> <a href={whatsappLink} target="_blank" rel="noreferrer">{contato.telefone}</a></li>
            <li><FaPhoneAlt aria-hidden="true" /> <a href={`tel:+55${contato.telefoneFixo.replace(/\D/g, '')}`}>{contato.telefoneFixo}</a></li>
            <li><FaEnvelope aria-hidden="true" /> <a href={`mailto:${contato.email}`}>{contato.email}</a></li>
            <li><FaInstagram aria-hidden="true" /> <a href={contato.instagram} target="_blank" rel="noreferrer">{contato.instagramUser}</a></li>
          </ul>
        </div>

        <div className="unidades">
          {unidades.map((u) => (
            <article key={u.nome} className="unidade">
              <iframe
                title={`Mapa — ${u.nome}`}
                src={mapaEmbed(u.mapa)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="unidade__info">
                <span className="unidade__tipo">{u.tipo}</span>
                <h3>{u.nome}</h3>
                <p><FaMapMarkerAlt aria-hidden="true" /> {u.endereco}<br />{u.cidade}</p>
                <a href={mapaLink(u.mapa)} target="_blank" rel="noreferrer">Abrir no Google Maps →</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
