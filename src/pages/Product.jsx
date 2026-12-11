import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Check, MapPin, PackageCheck, RotateCcw, ShieldCheck } from 'lucide-react'
import Rating from '../components/Rating'
import ProductRail from '../components/ProductRail'
import { QtyStepper } from '../components/CartDrawer'
import { PRODUCTS, discountPct, getCategory, getProduct, inr } from '../data/catalog'
import { useStore } from '../store/StoreContext'
import NotFound from './NotFound'

function PincodeCheck() {
  const [pin, setPin] = useState('')
  const [result, setResult] = useState(null)
  const check = (e) => {
    e.preventDefault()
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setResult({ ok: false, text: 'Enter a 6-digit Indian pincode, like 560077.' })
      return
    }
    const days = pin.startsWith('56') ? 2 : pin.startsWith('5') || pin.startsWith('6') ? 4 : 6
    const d = new Date(Date.now() + days * 86400000)
    setResult({ ok: true, text: `Delivery by ${d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })}` })
  }
  return (
    <form className="pincode" onSubmit={check}>
      <MapPin size={18} aria-hidden />
      <input inputMode="numeric" maxLength={6} placeholder="Enter pincode" aria-label="Delivery pincode" value={pin} onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))} />
      <button className="link-btn">Check</button>
      {result && <p className={result.ok ? 'pincode__ok' : 'pincode__err'}>{result.text}</p>}
    </form>
  )
}

export default function Product() {
  const { id } = useParams()
  const p = getProduct(id)
  const navigate = useNavigate()
  const { addItem } = useStore()
  const [img, setImg] = useState(0)
  const [size, setSize] = useState(p?.sizes?.[0]?.label)
  const [variant, setVariant] = useState(p?.variants[0].label)
  const [qty, setQty] = useState(1)
  const [showSticky, setShowSticky] = useState(false)
  const buyRef = useRef()

  useEffect(() => {
    setImg(0); setQty(1)
    setSize(p?.sizes?.[0]?.label); setVariant(p?.variants[0].label)
  }, [id])

  useEffect(() => {
    if (!buyRef.current) return
    const io = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting && e.boundingClientRect.top < 0))
    io.observe(buyRef.current)
    return () => io.disconnect()
  }, [id])

  if (!p) return <NotFound />
  const cat = getCategory(p.category)
  const v = p.variants.find((x) => x.label === variant) || p.variants[0]
  const s = p.sizes?.find((x) => x.label === size)
  const price = v.price + (s?.delta || 0)
  const mrp = v.mrp + (s?.delta || 0)
  const off = discountPct(price, mrp)
  const related = PRODUCTS.filter((x) => x.category === p.category && x.id !== p.id)
  const others = PRODUCTS.filter((x) => x.category !== p.category && x.bestseller).slice(0, 8)

  const add = (go) => {
    addItem({ productId: p.id, size, variant, qty, open: !go })
    if (go) navigate('/checkout')
  }

  return (
    <div className="pdp">
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <Link to={`/collections/${cat.slug}`}>{cat.name}</Link> / <span>{p.name}</span>
        </nav>
        <div className="pdp__grid">
          <div className="gallery">
            <div className="gallery__main">
              <img src={p.images[img]} alt={p.name} />
              {p.badge && <span className="pcard__badge">{p.badge}</span>}
            </div>
            {p.images.length > 1 && (
              <div className="gallery__thumbs">
                {p.images.map((src, n) => (
                  <button key={src} className={n === img ? 'is-active' : ''} onClick={() => setImg(n)} aria-label={`Show image ${n + 1}`}>
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="buy">
            <span className="buy__cat">{cat.subs ? cat.subs.find((x) => x.slug === p.sub)?.name : cat.name}</span>
            <h1 className="buy__title">{p.name}</h1>
            <p className="buy__tag">{p.tagline}</p>
            <Rating value={p.rating} count={p.reviews} />

            <div className="buy__price">
              <span className="price__now">{inr(price)}</span>
              {off > 0 && <><s className="price__mrp">MRP {inr(mrp)}</s><span className="price__off">{off}% off</span></>}
              <small className="muted">Inclusive of all taxes</small>
            </div>

            {p.sizes && (
              <div className="opt">
                <span className="opt__label">Size: <b>{size}</b></span>
                <div className="opt__row">
                  {p.sizes.map((x) => (
                    <button key={x.label} className={'opt__chip' + (x.label === size ? ' is-on' : '')} onClick={() => setSize(x.label)} aria-pressed={x.label === size}>{x.label}</button>
                  ))}
                </div>
              </div>
            )}
            {p.variants.length > 1 && (
              <div className="opt">
                <span className="opt__label">Pack: <b>{variant}</b></span>
                <div className="opt__row">
                  {p.variants.map((x) => (
                    <button key={x.label} className={'opt__chip' + (x.label === variant ? ' is-on' : '')} onClick={() => setVariant(x.label)} aria-pressed={x.label === variant}>
                      {x.label}<small>{inr(x.price + (s?.delta || 0))}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="buy__actions" ref={buyRef}>
              <QtyStepper value={qty} onChange={(n) => setQty(Math.max(1, Math.min(99, n)))} label={p.name} />
              <button className="btn btn--lg btn--ghost" onClick={() => add(false)}>Add to cart</button>
              <button className="btn btn--lg" onClick={() => add(true)}>Buy now</button>
            </div>

            <PincodeCheck />

            <ul className="buy__features">
              {p.features.map((f) => <li key={f}><Check size={16} aria-hidden /> {f}</li>)}
            </ul>

            <div className="buy__assure">
              <span><PackageCheck aria-hidden /> Ships in 1–3 days</span>
              <span><ShieldCheck aria-hidden /> GST invoice</span>
              <span><RotateCcw aria-hidden /> 48 h damage cover</span>
            </div>

            <Link to={`/combo?add=${p.id}`} className="combo-nudge">
              <b>Save up to 15% in a combo.</b> Add {p.name.toLowerCase()} to a mixed box with products from other categories.
            </Link>
          </div>
        </div>

        <section className="pdp__details">
          <div>
            <h2>About this product</h2>
            <p>{p.desc}</p>
          </div>
          <div>
            <h2>Specifications</h2>
            <table className="specs">
              <tbody>
                {Object.entries(p.specs).map(([k, val]) => <tr key={k}><th scope="row">{k}</th><td>{val}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        {related.length > 0 && (
          <section className="section">
            <h2 className="h-section">More in {cat.name.toLowerCase()}</h2>
            <ProductRail products={related} />
          </section>
        )}
        <section className="section">
          <h2 className="h-section">Customers also bought</h2>
          <ProductRail products={others} />
        </section>
      </div>

      <div className={'sticky-buy' + (showSticky ? ' is-shown' : '')} aria-hidden={!showSticky}>
        <img src={p.images[0]} alt="" />
        <div className="sticky-buy__info">
          <b>{p.name}</b>
          <span>{[size, p.variants.length > 1 ? variant : null].filter(Boolean).join(' / ')}</span>
        </div>
        <span className="price__now">{inr(price * qty)}</span>
        <button className="btn" onClick={() => add(false)} tabIndex={showSticky ? 0 : -1}>Add to cart</button>
      </div>
    </div>
  )
}
