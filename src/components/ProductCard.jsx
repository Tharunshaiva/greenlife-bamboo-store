import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import Rating from './Rating'
import { discountPct, getCategory, inr, startingMrp, startingPrice } from '../data/catalog'
import { useStore } from '../store/StoreContext'

export default function ProductCard({ product: p }) {
  const { addItem } = useStore()
  const price = startingPrice(p)
  const mrp = startingMrp(p)
  const off = discountPct(price, mrp)
  const cat = getCategory(p.category)
  return (
    <article className="pcard">
      <Link to={`/products/${p.id}`} className="pcard__media">
        <img src={p.images[0]} alt={p.name} loading="lazy" />
        {p.images[1] && <img className="pcard__alt" src={p.images[1]} alt="" loading="lazy" aria-hidden />}
        {p.badge && <span className="pcard__badge">{p.badge}</span>}
        <span className="pcard__rating"><Rating value={p.rating} count={p.reviews} compact /></span>
      </Link>
      <div className="pcard__body">
        <span className="pcard__cat">{cat.subs ? cat.subs.find((s) => s.slug === p.sub)?.name : cat.name}</span>
        <h3 className="pcard__title"><Link to={`/products/${p.id}`}>{p.name}</Link></h3>
        <p className="pcard__tag">{p.tagline}</p>
        <div className="pcard__foot">
          <div className="price">
            <span className="price__now">{(p.sizes || p.variants.length > 1) && <small>from </small>}{inr(price)}</span>
            {off > 0 && <s className="price__mrp">{inr(mrp)}</s>}
            {off > 0 && <span className="price__off">{off}% off</span>}
          </div>
          <button
            className="pcard__add"
            onClick={() => addItem({ productId: p.id, open: false })}
            aria-label={`Add ${p.name} to cart`}
          >
            <Plus size={18} aria-hidden /> Add
          </button>
        </div>
      </div>
    </article>
  )
}
