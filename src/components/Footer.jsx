import { Link } from 'react-router-dom'
import { Mail, Phone } from 'lucide-react'
import { categories } from '@data/catalog'

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-ink bg-surface-alt pb-20 lg:pb-0">
      <div className="container-x py-16">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center border-[1.5px] border-ink bg-accent text-[18px] font-bold text-white" style={{fontFamily:'var(--font-display)'}}>
                L
              </span>
              <div className="leading-none">
                <span className="block font-display text-[22px] font-bold tracking-[-0.04em] text-ink">LANKA<span className="text-accent">RENT</span></span>
                <span className="mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-muted">Gear rental directory / LK</span>
              </div>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Sri Lanka's rental marketplace. Find cameras, tools, camping gear and event
              equipment — and talk directly to the people who rent them.
            </p>
            <div className="mt-5 flex gap-2">
              {[
                { Icon: Mail, href: 'mailto:rootashfaq@gmail.com', label: 'Email' },
                { Icon: Phone, href: 'tel:+94778457655', label: 'Phone' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="grid h-9 w-9 place-items-center border border-ink/25 text-muted transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Explore</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link to="/browse" className="hover:text-ink">Browse all</Link></li>
              <li><Link to="/#categories" className="hover:text-ink">Categories</Link></li>
              <li><Link to="/#how" className="hover:text-ink">How it works</Link></li>
              <li><Link to="/list-gear" className="hover:text-ink">List your gear</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Categories</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              {categories.slice(0, 5).map((c) => (
                <li key={c.id}>
                  <Link to={`/browse?category=${c.id}`} className="hover:text-ink">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li><Link to="/contact" className="hover:text-ink">Contact</Link></li>
              <li><Link to="/about" className="hover:text-ink">About</Link></li>
              <li><Link to="/list-gear" className="hover:text-ink">Become a provider</Link></li>
              <li><Link to="/claim-listing" className="hover:text-ink">Claim/update listing</Link></li>
              <li><Link to="/faq" className="hover:text-ink">FAQ</Link></li>
              <li><Link to="/privacy" className="hover:text-ink">Privacy</Link></li>
              <li><Link to="/terms" className="hover:text-ink">Terms</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} LankaRent. Built in Sri Lanka.</p>
          <p className="max-w-xl md:text-right">
            Provider details are compiled from publicly available business listings. Always
            confirm availability, pricing and terms directly before renting.
          </p>
        </div>
      </div>
    </footer>
  )
}
