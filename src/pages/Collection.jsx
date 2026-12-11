import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { CATEGORIES, PRODUCTS, USE_SETS, getCategory, startingPrice } from '../data/catalog'

const PRICE_BANDS = [
  { key: 'u100', label: 'Under ₹100', test: (n) => n < 100 },
  { key: '100-300', label: '₹100 – ₹300', test: (n) => n >= 100 && n <= 300 },
  { key: '300-1000', label: '₹300 – ₹1,000', test: (n) => n > 300 && n <= 1000 },
  { key: 'o1000', label: 'Over ₹1,000', test: (n) => n > 1000 },
]
const SORTS = [
  { key: 'popular', label: 'Most popular' },
  { key: 'price-asc', label: 'Price: low to high' },
  { key: 'price-desc', label: 'Price: high to low' },
  { key: 'rating', label: 'Highest rated' },
  { key: 'new', label: 'New arrivals' },
]
const list = (v) => (v ? v.split(',').filter(Boolean) : [])

function Filters({ cats, subs, prices, minRating, toggle, setParam, clearAll, count }) {
  const decor = getCategory('home-decor')
  return (
    <div className="filters">
      <div className="filters__head">
        <h2>Filters</h2>
        {count > 0 && <button className="link-btn" onClick={clearAll}>Clear all ({count})</button>}
      </div>
      <fieldset>
        <legend>Category</legend>
        {CATEGORIES.map((c) => (
          <label key={c.slug} className="check">
            <input type="checkbox" checked={cats.includes(c.slug)} onChange={() => toggle('cats', c.slug)} />
            <span>{c.name}</span>
            <small>{PRODUCTS.filter((p) => p.category === c.slug).length}</small>
          </label>
        ))}
      </fieldset>
      {(cats.length === 0 || cats.includes('home-decor')) && (
        <fieldset>
          <legend>Home decor type</legend>
          {decor.subs.map((s) => (
            <label key={s.slug} className="check">
              <input type="checkbox" checked={subs.includes(s.slug)} onChange={() => toggle('sub', s.slug)} />
              <span>{s.name}</span>
            </label>
          ))}
        </fieldset>
      )}
      <fieldset>
        <legend>Price</legend>
        {PRICE_BANDS.map((b) => (
          <label key={b.key} className="check">
            <input type="checkbox" checked={prices.includes(b.key)} onChange={() => toggle('price', b.key)} />
            <span>{b.label}</span>
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Rating</legend>
        {[4.5, 4].map((r) => (
          <label key={r} className="check">
            <input type="radio" name="rating" checked={minRating === r} onChange={() => setParam('rating', String(r))} />
            <span>{r} and above</span>
          </label>
        ))}
        {minRating > 0 && <button className="link-btn" onClick={() => setParam('rating', '')}>Any rating</button>}
      </fieldset>
    </div>
  )
}

export default function Collection() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const [sheet, setSheet] = useState(false)

  const category = getCategory(slug)
  const q = params.get('q') || ''
  const set = USE_SETS.find((u) => u.slug === params.get('set'))
  const sort = params.get('sort') || 'popular'
  const cats = params.has('cats') ? list(params.get('cats')) : category ? [category.slug] : []
  const subs = list(params.get('sub'))
  const prices = list(params.get('price'))
  const minRating = Number(params.get('rating') || 0)

  const update = (mutate) => {
    const next = new URLSearchParams(params)
    mutate(next)
    // Category filters live in the query, so leave a category page for /all
    // as soon as the shopper changes which categories are selected.
    if (next.has('cats') && slug !== 'all') navigate(`/collections/all?${next}`)
    else setParams(next, { replace: true })
  }
  const toggle = (key, value) =>
    update((next) => {
      const current = key === 'cats' ? cats : list(next.get(key))
      const v = current.includes(value) ? current.filter((x) => x !== value) : [...current, value]
      next.set(key, v.join(','))
      if (!v.length && key !== 'cats') next.delete(key)
    })
  const setParam = (key, value) => update((next) => (value ? next.set(key, value) : next.delete(key)))
  const clearAll = () => navigate(slug === 'all' ? '/collections/all' : `/collections/${slug}`)

  const results = useMemo(() => {
    let r = PRODUCTS.filter((p) => {
      if (cats.length && !cats.includes(p.category)) return false
      if (subs.length && p.category === 'home-decor' && !subs.includes(p.sub)) return false
      if (subs.length && !cats.length && p.category !== 'home-decor') return false
      if (prices.length && !PRICE_BANDS.filter((b) => prices.includes(b.key)).some((b) => b.test(startingPrice(p)))) return false
      if (minRating && p.rating < minRating) return false
      if (set && !set.ids.includes(p.id)) return false
      if (q && !(p.name + ' ' + p.tagline + ' ' + p.desc).toLowerCase().includes(q.toLowerCase())) return false
      return true
    })
    const by = {
      popular: (a, b) => b.reviews - a.reviews,
      'price-asc': (a, b) => startingPrice(a) - startingPrice(b),
      'price-desc': (a, b) => startingPrice(b) - startingPrice(a),
      rating: (a, b) => b.rating - a.rating,
      new: (a, b) => Number(!!b.isNew) - Number(!!a.isNew),
    }
    return [...r].sort(by[sort] || by.popular)
  }, [cats.join(), subs.join(), prices.join(), minRating, set, q, sort])

  const activeCount = (params.has('cats') || slug === 'all' ? cats.length : 0) + subs.length + prices.length + (minRating ? 1 : 0)
  const title = q ? `Results for “${q}”` : set ? set.name : category ? category.name : 'All products'
  const blurb = set ? 'A curated set for this need.' : category ? category.blurb : 'Every bamboo product we make, in one place.'

  const chips = [
    ...(slug === 'all' || params.has('cats') ? cats.map((c) => ({ label: getCategory(c)?.name, clear: () => toggle('cats', c) })) : []),
    ...subs.map((s) => ({ label: getCategory('home-decor').subs.find((x) => x.slug === s)?.name, clear: () => toggle('sub', s) })),
    ...prices.map((k) => ({ label: PRICE_BANDS.find((b) => b.key === k)?.label, clear: () => toggle('price', k) })),
    ...(minRating ? [{ label: `${minRating}★ and above`, clear: () => setParam('rating', '') }] : []),
    ...(q ? [{ label: `“${q}”`, clear: () => setParam('q', '') }] : []),
    ...(set ? [{ label: set.name, clear: () => setParam('set', '') }] : []),
  ]

  const filterProps = { cats, subs, prices, minRating, toggle, setParam, clearAll, count: activeCount }

  return (
    <div className="collection">
      <div
        className={'coll-banner' + (category?.slug === 'home-decor' ? ' coll-banner--decor' : '')}
        style={category?.slug === 'home-decor' ? { '--banner': 'url(images/decor/banner-living.jpg)' } : undefined}
      >
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>{title}</span></nav>
          <h1>{title}</h1>
          <p>{blurb}</p>
          {category?.subs && (
            <div className="subnav">
              {category.subs.map((s) => (
                <button key={s.slug} className={'chip' + (subs.includes(s.slug) ? ' is-on' : '')} onClick={() => toggle('sub', s.slug)}>{s.name}</button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="wrap coll-body">
        <aside className="coll-side"><Filters {...filterProps} /></aside>
        <section>
          <div className="coll-toolbar">
            <button className="btn btn--ghost coll-filter-btn" onClick={() => setSheet(true)}>
              <SlidersHorizontal size={16} aria-hidden /> Filters {activeCount > 0 && `(${activeCount})`}
            </button>
            <span className="muted">{results.length} products</span>
            <label className="sort">
              <span>Sort by</span>
              <select value={sort} onChange={(e) => setParam('sort', e.target.value)}>
                {SORTS.map((s) => <option key={s.key} value={s.key}>{s.label}</option>)}
              </select>
            </label>
          </div>
          {chips.length > 0 && (
            <div className="chips">
              {chips.map((c) => (
                <button key={c.label} className="chip is-on" onClick={c.clear}>{c.label} <X size={14} aria-label="Remove filter" /></button>
              ))}
            </div>
          )}
          {results.length ? (
            <div className="grid">{results.map((p) => <ProductCard key={p.id} product={p} />)}</div>
          ) : (
            <div className="empty">
              <p>No products match these filters. Remove a filter or browse everything.</p>
              <button className="btn" onClick={() => navigate('/collections/all')}>Show all products</button>
            </div>
          )}
        </section>
      </div>

      {sheet && (
        <div className="sheet" role="dialog" aria-modal="true" aria-label="Filters">
          <div className="sheet__backdrop" onClick={() => setSheet(false)} />
          <div className="sheet__panel sheet__panel--bottom">
            <div className="sheet__head">
              <h2>Filter products</h2>
              <button className="icon-btn" onClick={() => setSheet(false)} aria-label="Close filters"><X /></button>
            </div>
            <div className="sheet__scroll"><Filters {...filterProps} /></div>
            <div className="sheet__foot">
              <button className="btn btn--block" onClick={() => setSheet(false)}>Show {results.length} products</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
