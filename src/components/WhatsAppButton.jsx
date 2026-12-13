import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../utils/whatsapp'

export default function WhatsAppButton() {
  return (
    <a href={whatsappUrl('السلام عليكم، لدي سؤال.')} target="_blank" rel="noopener noreferrer"
      aria-label="تواصلوا معنا عبر واتساب" className="fixed end-4 bottom-4 z-40 rounded-full bg-[#1f7a4d] p-4 text-white shadow-lg">
      <MessageCircle />
    </a>
  )
}
