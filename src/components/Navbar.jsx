import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Plus, Search } from 'lucide-react'

const links = [
  { to: '/browse', label: 'Browse' },
  { to: '/#categories', label: 'Categories' },
  { to: '/#how', label: 'How it works' },
  { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [location.pathname, location.hash])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-surface/85 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <nav className="container-x flex h-16 items-center justify-between gap-3 md:h-[72px]">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink text-[17px] font-extrabold text-accent shadow-card">
            L
          </span>
          <span className="font-display text-[19px] font-extrabold tracking-tight">
            Lanka<span className="bg-accent px-1 text-ink">Rent</span>
          </span>
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((l) =>
            l.to.startsWith('/#') ? (
              <Link
                key={l.to}
                to={l.to}
                className="text-[13.5px] font-medium text-muted transition-colors hover:text-ink"
              >
                {l.label}
              </Link>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-[13.5px] font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            )
          )}
        </div>

        <div className="flex items-center gap-2">
          <Link to="/browse" className="btn btn-outline hidden sm:inline-flex">
            <Search size={15} /> Find gear
          </Link>
          <Link to="/list-gear" className="btn btn-brand px-3 text-[12px] sm:px-5 sm:text-[13px]">
            <Plus size={15} /> <span className="hidden sm:inline">List your gear</span><span className="sm:hidden">List gear</span>
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line-strong bg-surface text-ink md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-line bg-surface md:hidden"
          >
            <div className="container-x flex flex-col py-3">
              {links.map((l) =>
                l.to.startsWith('/#') ? (
                  <Link
                    key={l.to}
                    to={l.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-line/70 py-3 text-sm text-muted last:border-0 hover:text-ink"
                  >
                    {l.label}
                  </Link>
                ) : (
                  <Link
                    key={l.to}
                    to={l.to}
                    className="border-b border-line/70 py-3 text-sm text-muted last:border-0 hover:text-ink"
                  >
                    {l.label}
                  </Link>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
