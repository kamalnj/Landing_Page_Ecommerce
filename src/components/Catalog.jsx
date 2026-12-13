import { useState } from 'react'
import ProductCard from './ProductCard'
import ProductDetailsDialog from './ProductDetailsDialog'
import { products } from '../data/products'

export default function Catalog({ onOrder }) {
  const [selectedProduct, setSelectedProduct] = useState(null)

  return (
    <>
      <section className="bg-beige py-14">
        <div className="wrap">
          <h1 className="title text-center">كتالوج المنتجات</h1>
          <p className="mt-3 text-center">اختاروا المنتج واضغطوا «اطلب الآن»، أو اختاروا رقمه في نموذج الطلب.</p>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 lg:gap-x-8">
            {products.map((p) => (
              <ProductCard key={p.code} product={p} onDetails={setSelectedProduct} onOrder={onOrder} />
            ))}
          </div>
        </div>
      </section>
      <ProductDetailsDialog
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOrder={onOrder}
      />
    </>
  )
}
