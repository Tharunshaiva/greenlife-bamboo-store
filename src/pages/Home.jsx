import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BadgeIndianRupee, Factory, Leaf, Truck } from 'lucide-react'
import ProductRail from '../components/ProductRail'
import { introLifted } from '../components/Intro'
import { CATEGORIES, PRODUCTS, USE_SETS, inr } from '../data/catalog'

const SLIDES = [
  {
    image: 'images/gl/hero-bamboo.webp',
    title: 'Swap every plastic stick in your kitchen',
    text: 'Skewers, chopsticks, kulfi sticks and stirrers, cut and polished in our own Bengaluru factory.',
    cta: 'Shop bestsellers',
    to: '/collections/all?sort=popular',
    tone: 'dark',
  },
  {
    image: 'images/decor/banner-living.jpg',
    title: 'Bamboo home decor has arrived',
    text: 'Hand-woven lamps, kitchenware, desk essentials and daily care. From ₹20.',
    cta: 'Explore home decor',
    to: '/collections/home-decor',
    tone: 'light',
  },
  {
    image: 'images/decor/banner-kitchen.jpg',
    title: 'Build a combo, save up to 15%',
    text: 'Mix products from different categories into one box. The more you mix, the more you save.',
    cta: 'Start your combo',
    to: '/combo',
    tone: 'dark',
  },
]
const SLIDE_MS = 3000

// Hero carousel. The indicator is a bamboo stalk: each node is a slide,
// and the active internode fills like a growing shoot.
// Auto-advances every 3s, also on hover; it only holds while a keyboard
// user is focused inside it, so they can reach the slide's button.
function Hero() {
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ready, setReady] = useState(introLifted)
  useEffect(() => {
    if (ready) return
    const go = () => setReady(true)
    window.addEventListener('intro:lifted', go)
    return () => window.removeEventListener('intro:lifted', go)
  }, [ready])
  useEffect(() => {
    if (paused || !ready) return
    const t = setTimeout(() => setI((n) => (n + 1) % SLIDES.length), SLIDE_MS)
    return () => clearTimeout(t)
  }, [i, paused, ready])

  return (
    <section
      className="hero"
      onFocus={(e) => e.target.matches(':focus-visible') && setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Featured"
    >
      {SLIDES.map((s, n) => (
        <div key={n} className={`hero__slide hero__slide--${s.tone}` + (n === i ? ' is-active' : '')} aria-hidden={n !== i}>
          <img src={s.image} alt="" />
          <div className="hero__copy">
            <h1 className="hero__title">{s.title}</h1>
            <p>{s.text}</p>
            <Link to={s.to} className="btn btn--sun btn--lg" tabIndex={n === i ? 0 : -1}>{s.cta}</Link>
          </div>
        </div>
      ))}
      <div className="stalk" role="tablist" aria-label="Choose slide">
        {SLIDES.map((s, n) => (
          <button
            key={n}
            role="tab"
            aria-selected={n === i}
            aria-label={`Slide ${n + 1}: ${s.title}`}
            className={'stalk__seg' + (n === i ? ' is-active' : '') + (n < i ? ' is-done' : '')}
            onClick={() => setI(n)}
          >
            <span style={{ animationDuration: SLIDE_MS + 'ms', animationPlayState: paused || !ready ? 'paused' : 'running' }} />
          </button>
        ))}
      </div>
    </section>
  )
}

function CategoryCircles() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h-section">Shop by category</h2>
        <div className="circles">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/collections/${c.slug}`} className="circle">
              <span className="circle__img"><img src={c.image} alt="" /></span>
              <span className="circle__name">{c.name}</span>
              {c.isNew && <em className="tag-new">New</em>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

const TABS = [
  { key: 'best', label: 'Bestsellers', pick: (p) => p.bestseller && p.category !== 'home-decor' },
  { key: 'decor', label: 'Home decor', pick: (p) => p.category === 'home-decor' },
  { key: 'new', label: 'New arrivals', pick: (p) => p.isNew },
  { key: 'rated', label: 'Top rated', pick: (p) => p.rating >= 4.6 },
]

function Bestsellers() {
  const [tab, setTab] = useState('best')
  const t = TABS.find((x) => x.key === tab)
  const list = PRODUCTS.filter(t.pick)
  return (
    <section className="section">
      <div className="wrap">
        <div className="section__head">
          <h2 className="h-section">Customer favourites</h2>
          <div className="tabs" role="tablist">
            {TABS.map((x) => (
              <button key={x.key} role="tab" aria-selected={tab === x.key} className={'tab' + (tab === x.key ? ' is-active' : '')} onClick={() => setTab(x.key)}>
                {x.label}
              </button>
            ))}
          </div>
        </div>
        <ProductRail products={list} key={tab} />
      </div>
    </section>
  )
}

function ComboPromo() {
  const picks = ['spoon-spatula', 'bamboo-skewer', 'seed-pencils'].map((id) => PRODUCTS.find((p) => p.id === id))
  return (
    <section className="section">
      <div className="wrap">
        <Link to="/combo" className="combo-promo">
          <div className="combo-promo__copy">
            <h2>Create your own bamboo combo</h2>
            <p>Pick products from two or more categories. Mix 3 items for 10% off, 5 items from 3 categories for 15% off.</p>
            <span className="btn btn--sun">Build my combo</span>
          </div>
          <div className="combo-promo__box" aria-hidden>
            {picks.map((p) => (
              <span key={p.id} className="combo-promo__slot"><img src={p.images[0]} alt="" /></span>
            ))}
            <span className="combo-promo__slot combo-promo__slot--empty">+</span>
          </div>
        </Link>
      </div>
    </section>
  )
}

function DecorShowcase() {
  const decor = CATEGORIES.find((c) => c.slug === 'home-decor')
  const firstOf = (sub) => PRODUCTS.find((p) => p.sub === sub)
  return (
    <section className="section decor-show">
      <div className="wrap">
        <div className="section__head">
          <h2 className="h-section">New: bamboo home decor</h2>
          <Link to="/collections/home-decor" className="link-more">View all</Link>
        </div>
        <div className="decor-grid">
          <Link to="/collections/home-decor?sub=lighting" className="decor-grid__hero">
            <img src="images/decor/hanging-lamp.jpg" alt="Woven bamboo pendant lamp" />
            <div>
              <h3>Home décor & lighting</h3>
              <p>Hand-woven pendants and table lamps from {inr(500)}</p>
            </div>
          </Link>
          {decor.subs.filter((s) => s.slug !== 'lighting').map((s) => {
            const p = firstOf(s.slug)
            return (
              <Link key={s.slug} to={`/collections/home-decor?sub=${s.slug}`} className="decor-grid__tile">
                <img src={p.images[0]} alt="" />
                <h3>{s.name}</h3>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function ShopByNeed() {
  return (
    <section className="section">
      <div className="wrap">
        <h2 className="h-section">Shop by need</h2>
        <div className="needs">
          {USE_SETS.map((u) => (
            <Link key={u.slug} to={`/collections/all?set=${u.slug}`} className="need">
              <img src={u.image} alt="" />
              <span>{u.name}<small>{u.ids.length} products</small></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// Interactive calculator: how much single-use plastic a household or
// café avoids by switching. Assumes ~1.2 g per plastic stick or stirrer.
function PlasticCalculator() {
  const [perWeek, setPerWeek] = useState(60)
  const yearly = perWeek * 52
  const kg = (yearly * 1.2) / 1000
  return (
    <section className="section">
      <div className="wrap">
      <div className="calc">
        <div className="calc__copy">
          <h2 className="h-section">How much plastic would you skip?</h2>
          <p>Move the slider to the number of sticks, stirrers, picks and spoons you go through in a week.</p>
          <label className="calc__label" htmlFor="calc">{perWeek} single-use pieces a week</label>
          <input id="calc" type="range" min="10" max="2000" step="10" value={perWeek} onChange={(e) => setPerWeek(+e.target.value)} />
          <div className="calc__marks"><span>Home</span><span>Café</span><span>Caterer</span></div>
        </div>
        <div className="calc__out" aria-live="polite">
          <div><b>{yearly.toLocaleString('en-IN')}</b><span>plastic pieces avoided a year</span></div>
          <div><b>{kg.toFixed(1)} kg</b><span>of plastic kept out of landfill</span></div>
          <Link to="/collections/all?sort=popular" className="btn btn--sun">Make the switch</Link>
        </div>
      </div>
      </div>
    </section>
  )
}

const STAGES = [
  { img: 'images/gl/stage-grove.webp', title: 'Harvested', text: 'Mature culms from managed groves, never old-growth forest.' },
  { img: 'images/gl/stage-splitting.webp', title: 'Split and gauged', text: 'Cut to size and held to ±0.1 mm.' },
  { img: 'images/gl/stage-polishing.webp', title: 'Polished', text: 'Smooth and splinter-free, with no bleach, wax or coating.' },
  { img: 'images/gl/stage-packing.webp', title: 'Kiln dried and packed', text: 'Under 12% moisture, packed in our own unit.' },
]

function GroveToPack() {
  return (
    <section className="section grove">
      <div className="wrap">
        <h2 className="h-section">From grove to your door, in four steps</h2>
        <ol className="stages">
          {STAGES.map((s, n) => (
            <li key={s.title} className="stage">
              <img src={s.img} alt="" loading="lazy" />
              <span className="stage__n">{n + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function TrustStrip() {
  const items = [
    { icon: Factory, title: 'Factory direct', text: 'Made in Bengaluru, not traded' },
    { icon: Leaf, title: 'Nothing added', text: 'No bleach, wax or coating' },
    { icon: BadgeIndianRupee, title: 'GST invoice', text: 'On every order' },
    { icon: Truck, title: 'Ships in 1–3 days', text: 'Pan-India delivery' },
  ]
  return (
    <section className="trust">
      <div className="wrap trust__row">
        {items.map(({ icon: Icon, title, text }) => (
          <div key={title} className="trust__item">
            <Icon aria-hidden />
            <div><b>{title}</b><span>{text}</span></div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryCircles />
      <Bestsellers />
      <ComboPromo />
      <DecorShowcase />
      <ShopByNeed />
      <PlasticCalculator />
      <GroveToPack />
    </>
  )
}
