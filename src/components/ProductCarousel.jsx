import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import SmartImage from './SmartImage'

export default function ProductCarousel({ images, name, badge, imageAlts, linkImages = false }) {
  const [i, setI] = useState(0)
  const startX = useRef(null)
  const move = (step) => setI((v) => (v + step + images.length) % images.length)
  // الاتجاه من اليمين إلى اليسار: السحب نحو اليمين يعرض الصورة التالية
  const swipe = (e) => {
    const dx = e.changedTouches[0].clientX - startX.current
    if (images.length > 1 && Math.abs(dx) > 40) move(dx > 0 ? 1 : -1)
  }
  const arrow = 'absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-ivory/90 p-1.5'

  return (
    <div>
      <div className="relative" onTouchStart={(e) => { startX.current = e.touches[0].clientX }} onTouchEnd={swipe}>
        {linkImages ? (
          <a href={images[i]} target="_blank" rel="noopener noreferrer" aria-label="تكبير صورة رأي الزبونة">
            <SmartImage key={images[i]} src={images[i]} alt={imageAlts?.[i] || `${name} - صورة ${i + 1}`} className="aspect-3/4" fit="object-contain" />
          </a>
        ) : (
          <SmartImage key={images[i]} src={images[i]} alt={imageAlts?.[i] || `${name} - صورة ${i + 1}`} className="aspect-3/4" fit="object-contain" />
        )}
        {badge && <span className="absolute start-2 bottom-2 bg-ivory px-2.5 py-1 text-xs font-medium">{badge}</span>}
        {images.length > 1 && <>
          <button type="button" onClick={() => move(-1)} aria-label={`الصورة السابقة: ${name}`} className={`${arrow} start-2`}><ChevronRight size={18} /></button>
          <button type="button" onClick={() => move(1)} aria-label={`الصورة التالية: ${name}`} className={`${arrow} end-2`}><ChevronLeft size={18} /></button>
        </>}
      </div>
      {images.length > 1 && (
        <div className="mt-1 flex justify-center">
          {images.map((src, n) => (
            <button key={n} type="button" onClick={() => setI(n)} aria-label={`عرض الصورة ${n + 1}`} aria-current={n === i} className="group/dot cursor-pointer p-1.5">
              <span className="block size-2 rounded-full bg-brown/40 group-aria-current/dot:bg-ink" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
