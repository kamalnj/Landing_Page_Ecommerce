import { INSTAGRAM_URL } from '../data/config'
import { whatsappUrl } from '../utils/whatsapp'

export default function Footer() {
  return (
    <footer className="bg-ink px-5 pt-12 pb-24 text-center text-ivory">
      <p dir="ltr" className="font-serif text-3xl">BeautyHouse</p>
      <p className="mt-2 text-sm">منتجات العناية والجمال في المغرب</p>
      <p className="mt-5 flex justify-center gap-6">
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="underline">إنستغرام</a>
        <a href={whatsappUrl('السلام عليكم BeautyHouse')} target="_blank" rel="noopener noreferrer" className="underline">واتساب</a>
      </p>
      <p className="mt-6 text-xs">© {new Date().getFullYear()} BeautyHouse. جميع الحقوق محفوظة.</p>
    </footer>
  )
}
