import { useEffect, useRef } from 'react'
import ProductCarousel from './ProductCarousel'

export default function ProductDetailsDialog({ product, onClose, onOrder }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (product && !dialog.open) dialog.showModal()
    if (!product && dialog.open) dialog.close()
  }, [product])

  const orderProduct = () => {
    if (dialogRef.current?.open) dialogRef.current.close()
    onClose()
    onOrder(product.code)
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={onClose}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose()
      }}
      aria-labelledby="product-dialog-title"
      className="m-auto max-h-[90dvh] w-[min(90vw,56rem)] max-w-none overflow-y-auto border-0 bg-ivory p-0 text-ink shadow-2xl backdrop:bg-ink/60"
    >
      {product && (
        <div className="relative grid gap-6 p-5 sm:grid-cols-2 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل المنتج"
            className="absolute end-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-ivory text-2xl shadow"
          >
            ×
          </button>
          <ProductCarousel images={product.images} name={product.name} badge={product.badge} />
          <div className="flex flex-col justify-center">
            <p className="text-sm text-cocoa">{product.category} · {product.code}</p>
            <h2 id="product-dialog-title" className="mt-3 text-2xl sm:text-3xl">{product.name}</h2>
            <p className="mt-5 text-lg font-bold">
              {product.price ? `${product.price} درهم` : 'الثمن عبر واتساب'}
            </p>
            {product.description && <p className="mt-4 leading-7">{product.description}</p>}
            <button type="button" onClick={orderProduct} className="btn mt-7">اطلب الآن</button>
          </div>
        </div>
      )}
    </dialog>
  )
}
