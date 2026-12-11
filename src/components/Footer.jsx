import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react'
import { CATEGORIES, COMPANY } from '../data/catalog'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <span className="logo__word logo__word--light">GreenLife<span>Bamboo</span></span>
          <p>Every plastic stick in your kitchen has a bamboo replacement. We make it, in our own factory in Bengaluru.</p>
          <form className="newsletter" onSubmit={(e) => { e.preventDefault(); if (email) setJoined(true) }}>
            {joined ? (
              <p className="newsletter__done">You're subscribed. New launches and offers will reach your inbox.</p>
            ) : (
              <>
                <label htmlFor="nl">Hear about new launches first</label>
                <div>
                  <input id="nl" type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} />
                  <button className="btn btn--sun">Subscribe</button>
                </div>
              </>
            )}
          </form>
        </div>
        <div>
          <h3>Shop</h3>
          <ul>
            {CATEGORIES.map((c) => <li key={c.slug}><Link to={`/collections/${c.slug}`}>{c.name}</Link></li>)}
            <li><Link to="/combo">Build a combo</Link></li>
          </ul>
        </div>
        <div>
          <h3>Help</h3>
          <ul>
            <li><Link to="/orders">Your orders</Link></li>
            <li><span>Ships in 1–3 working days</span></li>
            <li><span>Damaged parcel? Report within 48 h</span></li>
            <li><span>GST invoice on every order</span></li>
          </ul>
        </div>
        <div>
          <h3>Talk to us</h3>
          <ul className="footer__contact">
            <li>
              <a href={COMPANY.whatsappLink} target="_blank" rel="noreferrer" className="wa-btn">
                <MessageCircle size={18} aria-hidden />
                <span>Chat on WhatsApp<small>{COMPANY.whatsapp}</small></span>
              </a>
            </li>
            <li><Mail size={16} aria-hidden /> {COMPANY.email}</li>
            <li><MapPin size={16} aria-hidden /> {COMPANY.address}</li>
          </ul>
          <div className="footer__social">
            <a href={COMPANY.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            <a href={COMPANY.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook /></a>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <span>© 2026 {COMPANY.name}, {COMPANY.legal}</span>
        <span>Prototype storefront. Ratings, some prices and all orders are demo data.</span>
      </div>
    </footer>
  )
}
