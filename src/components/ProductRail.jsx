import { useRef } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ProductCard from './ProductCard'

// Horizontal scroll rail, like boAt's best-seller carousels.
export default function ProductRail({ products }) {
  const ref = useRef()
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <div className="rail">
      <button className="rail__btn rail__btn--prev" onClick={() => scroll(-1)} aria-label="Scroll back"><ChevronLeft /></button>
      <div className="rail__track" ref={ref}>
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <button className="rail__btn rail__btn--next" onClick={() => scroll(1)} aria-label="Scroll forward"><ChevronRight /></button>
    </div>
  )
}
