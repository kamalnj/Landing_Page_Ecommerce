import ProductCarousel from './ProductCarousel'

export default function ProductCard({ product: p, onDetails, onOrder }) {
  return (
    <article className="group flex flex-col">
      <ProductCarousel images={p.images} name={p.name} badge={p.badge} />
      <p className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-cocoa">
        <span>{p.category}</span>
        <bdi className="bg-ink px-2 py-0.5 font-bold text-white">{p.code}</bdi>
      </p>
      <h2 className="mt-2 grow text-xl">{p.name}</h2>
      <p className="mt-2 font-bold">{p.price ? `${p.price} درهم` : 'الثمن عبر واتساب'}</p>
      <button type="button" onClick={() => onDetails(p)} className="btn-line mt-3 !px-3">تفاصيل المنتج</button>
      <button onClick={() => onOrder(p.code)} className="btn mt-3 !px-3" aria-label={`اطلب ${p.name}`}>اطلب الآن</button>
    </article>
  )
}
