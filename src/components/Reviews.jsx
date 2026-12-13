import ProductCarousel from './ProductCarousel'
import { reviews } from '../data/reviews'

export default function Reviews() {
  if (!reviews.length) return null

  return (
    <section className="section bg-beige" aria-labelledby="reviews-title">
      <div className="wrap max-w-5xl">
        <h2 id="reviews-title" className="title text-center">آراء زبوناتنا</h2>
        <div className="mx-auto mt-10 max-w-xl">
          <ProductCarousel
            images={reviews.map((review) => review.image)}
            imageAlts={reviews.map((review) => review.alt)}
            name="آراء زبوناتنا"
            linkImages
          />
        </div>
      </div>
    </section>
  )
}
