import { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { CheckCircle2, Package } from 'lucide-react'
import { useStore } from '../store/StoreContext'
import { inr } from '../data/catalog'

const STEPS = ['Confirmed', 'Packed', 'Shipped', 'Delivered']
// Demo timeline: status advances with the minutes since the order was placed,
// so a client can watch an order move during a walkthrough.
const stageOf = (order, now) => {
  if (order.status === 'Cancelled') return -1
  const mins = (now - new Date(order.placedAt).getTime()) / 60000
  return mins < 2 ? 0 : mins < 10 ? 1 : mins < 60 ? 2 : 3
}
const fmt = (iso, opts = { day: 'numeric', month: 'short', year: 'numeric' }) => new Date(iso).toLocaleDateString('en-IN', opts)

function Timeline({ stage }) {
  return (
    <ol className="timeline" aria-label="Order progress">
      {STEPS.map((s, n) => (
        <li key={s} className={(n <= stage ? 'is-done' : '') + (n === stage ? ' is-current' : '')}>
          <span className="timeline__dot" aria-hidden />
          <span>{s}</span>
        </li>
      ))}
    </ol>
  )
}

function OrderCard({ order, now, open }) {
  const { cancelOrder, reorder } = useStore()
  const stage = stageOf(order, now)
  const items = order.lines.reduce((n, l) => n + l.qty, 0)
  return (
    <article className={'order' + (open ? ' order--open' : '')}>
      <header className="order__head">
        <div><span className="muted small">Order</span><b>#{order.id}</b></div>
        <div><span className="muted small">Placed</span><b>{fmt(order.placedAt)}</b></div>
        <div><span className="muted small">Total</span><b>{inr(order.totals.total)}</b></div>
        <div>
          <span className={'status status--' + (stage < 0 ? 'cancelled' : STEPS[stage].toLowerCase())}>
            {stage < 0 ? 'Cancelled' : STEPS[stage]}
          </span>
        </div>
      </header>
      {stage >= 0 && <Timeline stage={stage} />}
      {stage >= 0 && stage < 3 && <p className="order__eta">Arriving by {fmt(order.eta, { weekday: 'long', day: 'numeric', month: 'short' })}</p>}
      <ul className="order__lines">
        {order.lines.map((l) => (
          <li key={l.key}>
            <img src={l.image} alt="" />
            <div>
              <b>{l.name}</b>
              <span className="muted small">{l.kind === 'combo' ? l.items.map((i) => i.name).join(', ') : l.option}</span>
              <span className="small">Qty {l.qty} · {inr(l.price * l.qty)}</span>
            </div>
          </li>
        ))}
      </ul>
      <footer className="order__foot">
        <span className="muted small">{items} items · {order.payment} · {order.address.city}, {order.address.pincode}</span>
        <div className="order__actions">
          {!open && <Link className="btn btn--ghost btn--sm" to={`/orders/${order.id}`}>View details</Link>}
          <button className="btn btn--ghost btn--sm" onClick={() => reorder(order.lines)}>Buy again</button>
          {stage >= 0 && stage < 2 && <button className="link-btn" onClick={() => cancelOrder(order.id)}>Cancel order</button>}
        </div>
      </footer>
      {open && (
        <div className="order__detail">
          <div>
            <h3>Delivering to</h3>
            <p>{order.address.name}<br />{order.address.address}<br />{order.address.city}, {order.address.state} {order.address.pincode}<br />{order.address.phone}</p>
          </div>
          <div>
            <h3>Payment</h3>
            <div className="sumrow"><span>MRP total</span><span>{inr(order.totals.mrpTotal)}</span></div>
            <div className="sumrow sumrow--save"><span>Discount</span><span>−{inr(order.totals.savings)}</span></div>
            <div className="sumrow"><span>Delivery</span><span>{order.totals.shipping ? inr(order.totals.shipping) : 'Free'}</span></div>
            <div className="sumrow sumrow--total"><span>Paid by {order.payment}</span><b>{inr(order.totals.total)}</b></div>
          </div>
        </div>
      )}
    </article>
  )
}

export default function Orders() {
  const { orderId } = useParams()
  const [params] = useSearchParams()
  const { orders } = useStore()
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 15000)
    return () => clearInterval(t)
  }, [])

  const single = orderId ? orders.find((o) => o.id === orderId) : null

  if (orderId) {
    return (
      <div className="wrap page-narrow orders">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <Link to="/orders">Your orders</Link> / <span>#{orderId}</span></nav>
        {params.get('placed') && single && (
          <div className="placed">
            <CheckCircle2 size={40} aria-hidden />
            <div>
              <h1>Order placed</h1>
              <p>Thank you, {single.address.name.split(' ')[0]}. Your order is confirmed. Track it any time from Your orders.</p>
            </div>
          </div>
        )}
        {single ? <OrderCard order={single} now={now} open /> : <p>We couldn't find order #{orderId} on this device. <Link to="/orders">See all your orders</Link>.</p>}
        <Link to="/collections/all" className="btn btn--ghost">Continue shopping</Link>
      </div>
    )
  }

  return (
    <div className="wrap page-narrow orders">
      <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Your orders</span></nav>
      <h1>Your orders</h1>
      {orders.length === 0 ? (
        <div className="empty">
          <Package size={40} aria-hidden />
          <p>You haven't placed an order yet. Orders you place on this device show up here, with live tracking.</p>
          <Link className="btn" to="/collections/all">Start shopping</Link>
        </div>
      ) : (
        orders.map((o) => <OrderCard key={o.id} order={o} now={now} />)
      )}
    </div>
  )
}
