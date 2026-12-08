import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'
import Seo from '@components/Seo'

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-24 text-center">
      <Seo title="Page not found" noindex />
      <span className="grid h-16 w-16 place-items-center rounded-none bg-accent-soft text-accent">
        <Compass size={30} />
      </span>
      <h1 className="display mt-6 text-6xl text-ink">404</h1>
      <h2 className="display mt-2 text-2xl text-ink">This page went renting</h2>
      <p className="mt-2 max-w-sm text-sm text-muted">
        We couldn't find what you were looking for. Let's get you back to the gear.
      </p>
      <div className="mt-7 flex gap-3">
        <Link to="/" className="btn btn-outline">Home</Link>
        <Link to="/browse" className="btn btn-brand">Browse gear</Link>
      </div>
    </div>
  )
}
