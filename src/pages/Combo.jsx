import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, Plus, X } from 'lucide-react'
import { CATEGORIES, PRODUCTS, getCategory, getProduct, inr, startingMrp, startingPrice } from '../data/catalog'
import { useStore } from '../store/StoreContext'

const SLOTS = 6

// Home decor's four sub-ranges count as separate categories in a combo,
// so a toothbrush and a pen are a valid mix.
const groupOf = (p) => (p.sub ? `home-decor/${p.sub}` : p.category)
const groupName = (g) => {
  const [c, sub] = g.split('/')
  const cat = getCategory(c)
  return sub ? cat.subs.find((s) => s.slug === sub).name : cat.name
}

const TIERS = [
  { items: 2, groups: 2, pct: 5, label: '2 items, 2 categories' },
  { items: 3, groups: 2, pct: 10, label: '3 items, 2 categories' },
  { items: 5, groups: 3, pct: 15, label: '5 items, 3 categories' },
]
const tierFor = (n, g) => [...TIERS].reverse().find((t) => n >= t.items && g >= t.groups)

function nextHint(t, n, g) {
  const needItems = Math.max(0, t.items - n)
  const needGroups = Math.max(0, t.groups - g)
  const items = `${needItems} more item${needItems > 1 ? 's' : ''}`
  if (needItems && needGroups) {
    return `Add ${items}, with at least ${needGroups} from a new category, to unlock ${t.pct}% off.`
  }
  if (needGroups) return `Add an item from a new category to unlock ${t.pct}% off.`
  return `Add ${items} to unlock ${t.pct}% off.`
}

const PRESETS = [
  { name: 'Zero-plastic kitchen', ids: ['spoon-spatula', 'cups-mugs', 'bamboo-skewer', 'chopsticks', 'serving-tray'] },
  { name: 'Party host kit', ids: ['balloon-stick', 'paddle-skewer', 'kulfi-sticks', 'toothpick', 'cups-mugs'] },
  { name: 'Desk & daily care', ids: ['ball-pens', 'seed-pencils', 'toothbrush', 'hair-comb', 'earbud-sticks'] },
]

export default function Combo() {
  const [params] = useSearchParams()
  const { addCombo } = useStore()
  const [box, setBox] = useState([])
  const [filter, setFilter] = useState('all')
  const [name, setName] = useState('')
  const [added, setAdded] = useState(false)

  useEffect(() => {
    const id = params.get('add')
    if (id && getProduct(id)) setBox([id])
  }, [params])

  const items = box.map(getProduct)
  const groups = [...new Set(items.map(groupOf))]
  const tier = tierFor(items.length, groups.length)
  const nextTier = TIERS.find((t) => !(items.length >= t.items && groups.length >= t.groups))
  const subtotal = items.reduce((n, p) => n + startingPrice(p), 0)
  const mrp = items.reduce((n, p) => n + startingMrp(p), 0)
  const discount = tier ? Math.round((subtotal * tier.pct) / 100) : 0
  const total = subtotal - discount

  const toggle = (id) => {
    setAdded(false)
    setBox((b) => (b.includes(id) ? b.filter((x) => x !== id) : b.length >= SLOTS ? b : [...b, id]))
  }

  const visible = useMemo(
    () => PRODUCTS.filter((p) => filter === 'all' || p.category === filter),
    [filter],
  )

  const hint = !items.length
    ? 'Pick your first product from the shelf.'
    : groups.length < 2
      ? `Now add something from a different category than ${groupName(groups[0]).toLowerCase()}.`
      : nextTier
        ? nextHint(nextTier, items.length, groups.length)
        : 'Top saving unlocked. Your box is ready.'

  const submit = () => {
    addCombo({
      name: name.trim() || 'My bamboo combo',
      items: items.map((p) => ({ productId: p.id, name: p.name, image: p.images[0], category: groupOf(p) })),
      price: total,
      mrp,
    })
    setAdded(true)
  }

  return (
    <div className="combo">
      <div className="combo__intro wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>Build a combo</span></nav>
        <h1>Create your own bamboo combo</h1>
        <p>Fill the box with up to {SLOTS} products from different categories. Each mix unlocks a bigger discount.</p>
        <div className="presets">
          <span className="muted">Start from a ready box:</span>
          {PRESETS.map((pr) => (
            <button key={pr.name} className="chip" onClick={() => { setBox(pr.ids); setName(pr.name); setAdded(false) }}>{pr.name}</button>
          ))}
        </div>
      </div>

      <div className="wrap combo__grid">
        <section aria-label="Product shelf">
          <div className="chips chips--scroll">
            <button className={'chip' + (filter === 'all' ? ' is-on' : '')} onClick={() => setFilter('all')}>All</button>
            {CATEGORIES.map((c) => (
              <button key={c.slug} className={'chip' + (filter === c.slug ? ' is-on' : '')} onClick={() => setFilter(c.slug)}>{c.name}</button>
            ))}
          </div>
          <div className="shelf">
            {visible.map((p) => {
              const on = box.includes(p.id)
              const full = !on && box.length >= SLOTS
              return (
                <button key={p.id} className={'shelf__item' + (on ? ' is-on' : '')} onClick={() => toggle(p.id)} disabled={full} aria-pressed={on}>
                  <img src={p.images[0]} alt="" />
                  <span className="shelf__name">{p.name}</span>
                  <span className="shelf__meta">{groupName(groupOf(p))}</span>
                  <span className="shelf__price">{inr(startingPrice(p))}</span>
                  <span className="shelf__mark" aria-hidden>{on ? <Check size={16} /> : <Plus size={16} />}</span>
                </button>
              )
            })}
          </div>
        </section>

        <aside className="boxpanel" aria-label="Your combo box">
          <h2>Your bamboo box</h2>
          <div className="bbox">
            {Array.from({ length: SLOTS }).map((_, n) => {
              const p = items[n]
              return (
                <div key={n} className={'bbox__cell' + (p ? ' is-filled' : '')}>
                  {p ? (
                    <>
                      <img src={p.images[0]} alt={p.name} />
                      <button className="bbox__remove" onClick={() => toggle(p.id)} aria-label={`Remove ${p.name}`}><X size={14} /></button>
                    </>
                  ) : (
                    <span aria-hidden>{n + 1}</span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="tiers" aria-label="Combo discounts">
            {TIERS.map((t) => {
              const hit = items.length >= t.items && groups.length >= t.groups
              return (
                <div key={t.pct} className={'tier' + (hit ? ' is-hit' : '') + (tier?.pct === t.pct ? ' is-current' : '')}>
                  <b>{t.pct}%</b>
                  <span>{t.label}</span>
                </div>
              )
            })}
          </div>
          <p className="boxpanel__hint" aria-live="polite">{hint}</p>

          {groups.length > 0 && (
            <ul className="boxpanel__groups">
              {groups.map((g) => <li key={g}>{groupName(g)}</li>)}
            </ul>
          )}

          <label className="field">
            <span>Name your combo</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="My bamboo combo" maxLength={40} />
          </label>

          <div className="boxpanel__sum">
            <div className="sumrow"><span>Items ({items.length})</span><span>{inr(subtotal)}</span></div>
            <div className="sumrow sumrow--save"><span>Combo discount {tier ? `(${tier.pct}%)` : ''}</span><span>−{inr(discount)}</span></div>
            <div className="sumrow sumrow--total"><span>Combo price</span><b>{inr(total)}</b></div>
          </div>
          <button className="btn btn--block btn--lg" disabled={!tier} onClick={submit}>
            {added ? 'Added. Add another box' : tier ? `Add combo to cart · ${inr(total)}` : 'Mix 2 categories to continue'}
          </button>
          <p className="muted small">Each product ships in its smallest pack. Change packs later from the product page.</p>
        </aside>
      </div>
    </div>
  )
}
