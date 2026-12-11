import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const MESSAGES = [
  { text: 'Free delivery on orders over ₹499', to: '/collections/all' },
  { text: 'New: Bamboo home decor, from lamps to toothbrushes', to: '/collections/home-decor' },
  { text: 'Build your own combo and save up to 15%', to: '/combo' },
]

export default function AnnouncementBar() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % MESSAGES.length), 4000)
    return () => clearInterval(t)
  }, [])
  const m = MESSAGES[i]
  return (
    <div className="announce" role="region" aria-label="Offers">
      <Link key={i} to={m.to} className="announce__msg">{m.text}</Link>
    </div>
  )
}
