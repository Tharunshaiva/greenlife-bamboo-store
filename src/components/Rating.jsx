import { Star } from 'lucide-react'

export default function Rating({ value, count, compact }) {
  return (
    <span className="rating" aria-label={`Rated ${value} out of 5 from ${count} reviews`}>
      <Star size={13} strokeWidth={0} fill="currentColor" aria-hidden />
      <b>{value.toFixed(1)}</b>
      {!compact && <span className="rating__count">({count.toLocaleString('en-IN')})</span>}
    </span>
  )
}
