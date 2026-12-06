import { FaWhatsapp } from 'react-icons/fa'
import { contato } from '../data/site'

export default function WhatsAppButton() {
  return (
    <a
      className="whats-float"
      href={`https://wa.me/${contato.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de agendar uma consulta.')}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
    >
      <FaWhatsapp />
    </a>
  )
}
