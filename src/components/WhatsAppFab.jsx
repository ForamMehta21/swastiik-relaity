import { MessageCircle } from 'lucide-react'
import content from '../data/content.json'

export default function WhatsAppFab() {
  const { brand } = content
  return (
    <a
      href={`https://wa.me/${brand.whatsapp}?text=Hi%20Swastiik%20Realty%2C%20I'm%20interested%20in%20your%20projects.`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-40 bg-[#25D366] text-white rounded-full shadow-lg w-14 h-14 grid place-items-center hover:scale-105 transition"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  )
}
