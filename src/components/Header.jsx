import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { ChevronDown, Menu, Package, Search, ShoppingBag, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS } from '../data/catalog'
import { useStore } from '../store/StoreContext'

function SearchBox({ onDone }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const matches = q.trim().length > 1
    ? PRODUCTS.filter((p) => (p.name + ' ' + p.tagline).toLowerCase().includes(q.trim().toLowerCase())).slice(0, 6)
    : []
  const submit = (e) => {
    e.preventDefault()
    if (!q.trim()) return
    navigate(`/collections/all?q=${encodeURIComponent(q.trim())}`)
    setOpen(false)
    onDone?.()
  }
  return (
    <form className="search" onSubmit={submit} role="search">
      <Search size={18} aria-hidden />
      <input
        type="search"
        value={q}
        onChange={(e) => { setQ(e.target.value); setOpen(true) }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder="Search skewers, lamps, chopsticks"
        aria-label="Search products"
      />
      {open && matches.length > 0 && (
        <ul className="search__results">
          {matches.map((p) => (
            <li key={p.id}>
              <Link to={`/products/${p.id}`} onClick={() => { setQ(''); onDone?.() }}>
                <img src={p.images[0]} alt="" />
                <span>{p.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default function Header() {
  const { totals, setDrawerOpen, orders } = useStore()
  const [mega, setMega] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const closeTimer = useRef()

  useEffect(() => { setMega(false); setMobile(false) }, [location.pathname, location.search])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const openMega = () => { clearTimeout(closeTimer.current); setMega(true) }
  const closeMega = () => { closeTimer.current = setTimeout(() => setMega(false), 120) }
  const activeOrders = orders.filter((o) => o.status !== 'Cancelled').length

  return (
    <header className={'header' + (scrolled ? ' header--scrolled' : '')}>
      <div className="header__inner">
        <button className="icon-btn header__burger" onClick={() => setMobile(true)} aria-label="Open menu"><Menu /></button>
        <Link to="/" className="logo" aria-label="GreenLife Bamboo home">
          <span className="logo__mark"><img src="images/gl/logo.png" alt="" /></span>
          <span className="logo__word">GreenLife<span>Bamboo</span></span>
        </Link>

        <nav className="nav" aria-label="Main">
          <div className="nav__item" onMouseEnter={openMega} onMouseLeave={closeMega}>
            <button className="nav__link" aria-expanded={mega} onClick={() => setMega((m) => !m)}>
              Categories <ChevronDown size={16} aria-hidden />
            </button>
            {mega && (
              <div className="mega" onMouseEnter={openMega} onMouseLeave={closeMega}>
                <div className="mega__grid">
                  {CATEGORIES.map((c) => (
                    <Link key={c.slug} to={`/collections/${c.slug}`} className="mega__cat">
                      <img src={c.image} alt="" />
                      <span>{c.name}{c.isNew && <em className="tag-new">New</em>}</span>
                    </Link>
                  ))}
                </div>
                <Link to="/collections/all" className="mega__all">Browse all {PRODUCTS.length} products</Link>
              </div>
            )}
          </div>
          <NavLink to="/collections/home-decor" className="nav__link">Home decor <em className="tag-new">New</em></NavLink>
          <NavLink to="/combo" className="nav__link">Build a combo</NavLink>
          <NavLink to="/collections/all" end className="nav__link">Shop all</NavLink>
        </nav>

        <div className="header__search"><SearchBox /></div>

        <div className="header__actions">
          <Link to="/orders" className="icon-btn icon-btn--label" aria-label="Your orders">
            <Package aria-hidden />
            <span className="icon-btn__text">Your orders</span>
            {activeOrders > 0 && <span className="dot-count dot-count--quiet">{activeOrders}</span>}
          </Link>
          <button className="icon-btn icon-btn--label" onClick={() => setDrawerOpen(true)} aria-label={`Cart, ${totals.items} items`}>
            <ShoppingBag aria-hidden />
            <span className="icon-btn__text">Cart</span>
            {totals.items > 0 && <span className="dot-count" key={totals.items}>{totals.items}</span>}
          </button>
        </div>
      </div>
      <div className="header__search-mobile"><SearchBox /></div>

      {mobile && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="sheet__backdrop" onClick={() => setMobile(false)} />
          <div className="sheet__panel sheet__panel--left">
            <div className="sheet__head">
              <span className="logo__word">GreenLife<span>Bamboo</span></span>
              <button className="icon-btn" onClick={() => setMobile(false)} aria-label="Close menu"><X /></button>
            </div>
            <nav className="mnav" aria-label="Mobile">
              <Link to="/collections/all">Shop all</Link>
              {CATEGORIES.map((c) => (
                <Link key={c.slug} to={`/collections/${c.slug}`}>
                  <img src={c.image} alt="" />{c.name}{c.isNew && <em className="tag-new">New</em>}
                </Link>
              ))}
              <Link to="/combo">Build a combo</Link>
              <Link to="/orders">Your orders</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
