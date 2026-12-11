import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="wrap page-narrow empty">
      <h1>We can't find that page</h1>
      <p>The link may be old, or the product may have moved. Try the full catalogue.</p>
      <Link className="btn" to="/collections/all">Shop all products</Link>
    </div>
  )
}
