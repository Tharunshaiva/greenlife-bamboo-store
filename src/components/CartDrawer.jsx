import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from 'lucide-react'
import { useStore, SHIPPING_FREE_OVER } from '../store/StoreContext'
import { inr } from '../data/catalog'

export function QtyStepper({ value, onChange, label }) {
  return (
    <div className="qty" role="group" aria-label={`Quantity for ${label}`}>
      <button onClick={() => onChange(value - 1)} aria-label="Decrease quantity"><Minus size={14} /></button>
      <span aria-live="polite">{value}</span>
      <button onClick={() => onChange(value + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
    </div>
  )
}

export function CartLines({ editable = true }) {
  const { cart, setQty, removeLine } = useStore()
  return (
    <ul className="lines">
      {cart.map((l) => (
        <li key={l.key} className="line">
          <div className={'line__img' + (l.kind === 'combo' ? ' line__img--combo' : '')}>
            {l.kind === 'combo'
              ? l.items.slice(0, 4).map((i) => <img key={i.productId} src={i.image} alt="" />)
              : <img src={l.image} alt="" />}
          </div>
          <div className="line__info">
            <span className="line__name">
              {l.kind === 'product' ? <Link to={`/products/${l.productId}`}>{l.name}</Link> : l.name}
            </span>
            {l.option && <span className="line__opt">{l.option}</span>}
            {l.kind === 'combo' && <span className="line__opt">{l.items.map((i) => i.name).join(', ')}</span>}
            <span className="line__price">
              {inr(l.price * l.qty)} {l.mrp > l.price && <s>{inr(l.mrp * l.qty)}</s>}
            </span>
            {editable ? (
              <div className="line__ctrl">
                <QtyStepper value={l.qty} onChange={(q) => setQty(l.key, q)} label={l.name} />
                <button className="link-btn" onClick={() => removeLine(l.key)}><Trash2 size={14} aria-hidden /> Remove</button>
              </div>
            ) : (
              <span className="line__opt">Qty {l.qty}</span>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

export function FreeShipMeter() {
  const { totals } = useStore()
  const left = SHIPPING_FREE_OVER - totals.subtotal
  const pct = Math.min(100, (totals.subtotal / SHIPPING_FREE_OVER) * 100)
  return (
    <div className="shipmeter">
      <Truck size={18} aria-hidden />
      <div>
        <p>{left > 0 ? <>Add <b>{inr(left)}</b> more for free delivery</> : <>You get <b>free delivery</b> on this order</>}</p>
        <div className="shipmeter__bar"><span style={{ width: pct + '%' }} /></div>
      </div>
    </div>
  )
}

export default function CartDrawer() {
  const { cart, totals, drawerOpen, setDrawerOpen } = useStore()
  const navigate = useNavigate()
  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null
  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label="Your cart">
      <div className="sheet__backdrop" onClick={() => setDrawerOpen(false)} />
      <aside className="sheet__panel sheet__panel--right cart">
        <div className="sheet__head">
          <h2>Your cart <span className="muted">({totals.items})</span></h2>
          <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close cart" autoFocus><X /></button>
        </div>
        {cart.length === 0 ? (
          <div className="empty">
            <ShoppingBag size={40} aria-hidden />
            <p>Your cart is empty. Start with our bestsellers, or build a combo and save up to 15%.</p>
            <div className="empty__actions">
              <Link className="btn" to="/collections/all" onClick={() => setDrawerOpen(false)}>Shop all products</Link>
              <Link className="btn btn--ghost" to="/combo" onClick={() => setDrawerOpen(false)}>Build a combo</Link>
            </div>
          </div>
        ) : (
          <>
            <FreeShipMeter />
            <div className="cart__scroll"><CartLines /></div>
            <div className="cart__foot">
              {totals.savings > 0 && <p className="save-note">You save {inr(totals.savings)} on this order</p>}
              <div className="sumrow"><span>Subtotal</span><b>{inr(totals.subtotal)}</b></div>
              <button className="btn btn--block btn--lg" onClick={() => { setDrawerOpen(false); navigate('/checkout') }}>
                Checkout · {inr(totals.total)}
              </button>
              <p className="muted small center">Demo store: no payment is taken.</p>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
