import { FaWhatsapp } from 'react-icons/fa'
import { whatsappLink } from '../data/site'

export default function WhatsAppButton() {
  return (
    <a className="whats-float" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Conversar no WhatsApp">
      <FaWhatsapp />
    </a>
  )
}
