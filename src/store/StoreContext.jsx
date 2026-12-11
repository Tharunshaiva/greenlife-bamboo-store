import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { getProduct } from '../data/catalog'

// Cart, orders and UI state for the demo store. Everything persists to
// localStorage so the prototype survives a refresh during a client demo.

const StoreContext = createContext(null)

const load = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
const save = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: keep working in memory */
  }
}

// A cart line is either a single product or a combo bundle.
// key identifies identical lines so repeat adds increase quantity.
function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const existing = state.find((l) => l.key === action.line.key)
      if (existing) {
        return state.map((l) => (l.key === action.line.key ? { ...l, qty: Math.min(l.qty + action.line.qty, 99) } : l))
      }
      return [...state, action.line]
    }
    case 'qty':
      return state
        .map((l) => (l.key === action.key ? { ...l, qty: Math.max(0, Math.min(99, action.qty)) } : l))
        .filter((l) => l.qty > 0)
    case 'remove':
      return state.filter((l) => l.key !== action.key)
    case 'clear':
      return []
    default:
      return state
  }
}

export const SHIPPING_FREE_OVER = 499
export const SHIPPING_FEE = 49

export function StoreProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, () => load('gl.cart', []))
  const [orders, setOrders] = useState(() => load('gl.orders', []))
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef()

  useEffect(() => save('gl.cart', cart), [cart])
  useEffect(() => save('gl.orders', orders), [orders])

  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast({ message, id: Date.now() })
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const addItem = useCallback(
    ({ productId, size, variant, qty = 1, open = true }) => {
      const p = getProduct(productId)
      const v = p.variants.find((x) => x.label === variant) || p.variants[0]
      const s = p.sizes ? p.sizes.find((x) => x.label === size) || p.sizes[0] : null
      const price = v.price + (s ? s.delta : 0)
      const mrp = v.mrp + (s ? s.delta : 0)
      dispatch({
        type: 'add',
        line: {
          key: [p.id, s?.label, v.label].join('|'),
          kind: 'product',
          productId: p.id,
          name: p.name,
          image: p.images[0],
          option: [s?.label, p.variants.length > 1 ? v.label : null].filter(Boolean).join(' / '),
          price,
          mrp,
          qty,
        },
      })
      if (open) setDrawerOpen(true)
      else notify(`${p.name} added to cart`)
    },
    [notify],
  )

  const addCombo = useCallback(({ name, items, price, mrp }) => {
    dispatch({
      type: 'add',
      line: {
        key: 'combo|' + items.map((i) => i.productId).sort().join('+'),
        kind: 'combo',
        name,
        items,
        image: items[0]?.image,
        option: `${items.length} products, ${new Set(items.map((i) => i.category)).size} categories`,
        price,
        mrp,
        qty: 1,
      },
    })
    setDrawerOpen(true)
  }, [])

  const setQty = useCallback((key, qty) => dispatch({ type: 'qty', key, qty }), [])
  const removeLine = useCallback((key) => dispatch({ type: 'remove', key }), [])

  const totals = useMemo(() => {
    const items = cart.reduce((n, l) => n + l.qty, 0)
    const subtotal = cart.reduce((n, l) => n + l.price * l.qty, 0)
    const mrpTotal = cart.reduce((n, l) => n + l.mrp * l.qty, 0)
    const shipping = subtotal === 0 || subtotal >= SHIPPING_FREE_OVER ? 0 : SHIPPING_FEE
    return { items, subtotal, mrpTotal, savings: mrpTotal - subtotal, shipping, total: subtotal + shipping }
  }, [cart])

  const placeOrder = useCallback(
    ({ address, payment }) => {
      const now = new Date()
      const id = 'GL' + now.getFullYear().toString().slice(2) + String(Math.floor(100000 + Math.random() * 900000))
      const eta = new Date(now.getTime() + 5 * 86400000)
      const order = {
        id,
        placedAt: now.toISOString(),
        eta: eta.toISOString(),
        lines: cart,
        totals,
        address,
        payment,
        status: 'Confirmed',
      }
      setOrders((o) => [order, ...o])
      dispatch({ type: 'clear' })
      return order
    },
    [cart, totals],
  )

  const cancelOrder = useCallback((id) => {
    setOrders((o) => o.map((x) => (x.id === id ? { ...x, status: 'Cancelled' } : x)))
  }, [])

  const reorder = useCallback((lines) => {
    lines.forEach((line) => dispatch({ type: 'add', line }))
    setDrawerOpen(true)
  }, [])

  const value = {
    cart, totals, addItem, addCombo, setQty, removeLine,
    orders, placeOrder, cancelOrder, reorder,
    drawerOpen, setDrawerOpen,
    toast, notify,
  }
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => useContext(StoreContext)
