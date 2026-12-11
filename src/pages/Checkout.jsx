import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Banknote, CreditCard, Lock, Smartphone } from 'lucide-react'
import { CartLines, FreeShipMeter } from '../components/CartDrawer'
import { useStore } from '../store/StoreContext'
import { inr } from '../data/catalog'

const PAYMENTS = [
  { key: 'UPI', icon: Smartphone, label: 'UPI', note: 'GPay, PhonePe, Paytm' },
  { key: 'Card', icon: CreditCard, label: 'Credit or debit card', note: 'Visa, Mastercard, RuPay' },
  { key: 'Cash on delivery', icon: Banknote, label: 'Cash on delivery', note: 'Pay when it arrives' },
]
const STATES = ['Karnataka', 'Tamil Nadu', 'Kerala', 'Maharashtra', 'Telangana', 'Andhra Pradesh', 'Delhi', 'Gujarat', 'West Bengal', 'Other']

export default function Checkout() {
  const { cart, totals, placeOrder } = useStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', phone: '', email: '', pincode: '', address: '', city: '', state: 'Karnataka' })
  const [payment, setPayment] = useState('UPI')
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)

  if (!cart.length) {
    return (
      <div className="wrap page-narrow empty">
        <h1>Your cart is empty</h1>
        <p>Add a few products before you check out.</p>
        <Link className="btn" to="/collections/all">Shop all products</Link>
      </div>
    )
  }

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Enter a 10-digit mobile number.'
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email, or leave it blank.'
    if (!/^[1-9]\d{5}$/.test(form.pincode)) e.pincode = 'Enter a 6-digit pincode.'
    if (form.address.trim().length < 8) e.address = 'Enter your house number, street and area.'
    if (!form.city.trim()) e.city = 'Enter your city.'
    setErrors(e)
    return !Object.keys(e).length
  }
  const submit = (e) => {
    e.preventDefault()
    if (!validate()) return
    setPlacing(true)
    setTimeout(() => {
      const order = placeOrder({ address: form, payment })
      navigate(`/orders/${order.id}?placed=1`)
    }, 900)
  }
  const field = (k, label, props = {}) => (
    <label className={'field' + (errors[k] ? ' has-error' : '')}>
      <span>{label}</span>
      <input value={form[k]} onChange={set(k)} aria-invalid={!!errors[k]} {...props} />
      {errors[k] && <em>{errors[k]}</em>}
    </label>
  )

  return (
    <div className="wrap checkout">
      <h1>Checkout</h1>
      <form className="checkout__grid" onSubmit={submit} noValidate>
        <div className="checkout__steps">
          <section className="panel">
            <h2><span className="stepn">1</span> Delivery address</h2>
            <div className="fields">
              {field('name', 'Full name', { autoComplete: 'name' })}
              {field('phone', 'Mobile number', { inputMode: 'numeric', maxLength: 10, autoComplete: 'tel' })}
              {field('email', 'Email (optional)', { type: 'email', autoComplete: 'email' })}
              {field('pincode', 'Pincode', { inputMode: 'numeric', maxLength: 6, autoComplete: 'postal-code' })}
              <div className="fields__wide">{field('address', 'House no., street, area', { autoComplete: 'street-address' })}</div>
              {field('city', 'City', { autoComplete: 'address-level2' })}
              <label className="field">
                <span>State</span>
                <select value={form.state} onChange={set('state')}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
              </label>
            </div>
          </section>
          <section className="panel">
            <h2><span className="stepn">2</span> Payment</h2>
            <div className="pay">
              {PAYMENTS.map(({ key, icon: Icon, label, note }) => (
                <label key={key} className={'pay__opt' + (payment === key ? ' is-on' : '')}>
                  <input type="radio" name="pay" checked={payment === key} onChange={() => setPayment(key)} />
                  <Icon aria-hidden />
                  <span><b>{label}</b><small>{note}</small></span>
                </label>
              ))}
            </div>
            <p className="demo-note"><Lock size={14} aria-hidden /> This is a demo store. No payment is collected and nothing ships.</p>
          </section>
        </div>

        <aside className="panel checkout__summary">
          <h2>Order summary</h2>
          <FreeShipMeter />
          <CartLines editable={false} />
          <div className="sumrow"><span>MRP total</span><span>{inr(totals.mrpTotal)}</span></div>
          <div className="sumrow sumrow--save"><span>Discount</span><span>−{inr(totals.savings)}</span></div>
          <div className="sumrow"><span>Delivery</span><span>{totals.shipping ? inr(totals.shipping) : 'Free'}</span></div>
          <div className="sumrow sumrow--total"><span>To pay</span><b>{inr(totals.total)}</b></div>
          <button className="btn btn--block btn--lg" disabled={placing}>
            {placing ? 'Placing your order…' : `Place order · ${inr(totals.total)}`}
          </button>
        </aside>
      </form>
    </div>
  )
}
