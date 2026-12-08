import { useMemo, useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, X, PackageSearch, ArrowRight, SlidersHorizontal } from 'lucide-react'
import { categories, items, getCategory } from '@data/catalog'
import ItemCard from '@components/ItemCard'
import CategoryIcon from '@components/CategoryIcon'
import Seo from '@components/Seo'
import { getProvider } from '@data/providers'

const sortOptions = [
  { value: 'popular', label: 'Most popular' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
  { value: 'rating', label: 'Top rated' },
]

const avgRating = (item) => {
  const ps = item.providerIds.map(getProvider).filter(Boolean)
  return ps.reduce((s, p) => s + p.rating, 0) / (ps.length || 1)
}

export default function Browse() {
  const [params, setParams] = useSearchParams()
  const activeCategory = params.get('category') || 'all'
  const [query, setQuery] = useState(params.get('q') || '')
  const [sort, setSort] = useState('popular')
  const [area, setArea] = useState('all')
  const [maxPrice, setMaxPrice] = useState('all')

  useEffect(() => {
    setQuery(params.get('q') || '')
  }, [params])

  const areas = useMemo(() => {
    const vals = new Set()
    items.forEach((i) => i.providerIds.map(getProvider).filter(Boolean).forEach((p) => {
      const main = p.area.split('/')[0].split(',')[0].trim()
      if (main) vals.add(main)
    }))
    return ['all', ...Array.from(vals).sort()]
  }, [])

  const filtered = useMemo(() => {
    let list = items
    if (activeCategory !== 'all') list = list.filter((i) => i.category === activeCategory)
    const q = query.trim().toLowerCase()
    if (q) {
      list = list.filter((i) => {
        const cat = getCategory(i.category)
        return (
          i.name.toLowerCase().includes(q) ||
          i.tagline.toLowerCase().includes(q) ||
          cat?.name.toLowerCase().includes(q)
        )
      })
    }
    if (maxPrice !== 'all') list = list.filter((i) => i.price <= Number(maxPrice))
    if (area !== 'all') list = list.filter((i) => i.providerIds.map(getProvider).filter(Boolean).some((p) => p.area.toLowerCase().includes(area.toLowerCase())))
    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'rating') sorted.sort((a, b) => avgRating(b) - avgRating(a))
    if (sort === 'popular') sorted.sort((a, b) => b.providerIds.length - a.providerIds.length)
    return sorted
  }, [activeCategory, query, sort, area, maxPrice])

  const setCategory = (id) => {
    const next = new URLSearchParams(params)
    if (id === 'all') next.delete('category')
    else next.set('category', id)
    setParams(next, { replace: true })
  }

  const onQuery = (e) => {
    const value = e.target.value
    setQuery(value)
    const next = new URLSearchParams(params)
    if (value.trim()) next.set('q', value)
    else next.delete('q')
    setParams(next, { replace: true })
  }

  const clearAll = () => {
    setQuery('')
    setArea('all')
    setMaxPrice('all')
    setSort('popular')
    setParams({}, { replace: true })
  }

  const activeCat = activeCategory !== 'all' ? getCategory(activeCategory) : null

  return (
    <div className="pt-28 md:pt-32">
      <Seo title="Browse rental gear" description="Browse cameras, tools, camping gear, event AV, party furniture and machinery for rent in Sri Lanka." path="/browse" />
      <section className="container-x">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="eyebrow">The marketplace</span>
            <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">
              {activeCat ? activeCat.name : 'Browse all gear'}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
              {activeCat
                ? activeCat.blurb
                : 'Everything you need for the day — without buying it. Pick an item to see every provider and their contact numbers.'}
            </p>
          </div>
          <div className="flex items-center gap-2 md:flex-col md:items-end">
            <span className="display text-4xl sm:text-5xl text-ink">{filtered.length}</span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
              items found
            </span>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 lg:flex-row">
          <div className="flex flex-1 items-center gap-2.5 rounded-none border border-line-strong bg-surface px-4 shadow-sm focus-within:border-ink focus-within:ring-4 focus-within:ring-accent/35">
            <Search size={17} className="shrink-0 text-muted" />
            <input
              value={query}
              onChange={onQuery}
              placeholder="Search by item, category or keyword…"
              className="w-full bg-transparent py-3 text-sm text-ink outline-none placeholder:text-muted/70"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery('')
                  const n = new URLSearchParams(params)
                  n.delete('q')
                  setParams(n, { replace: true })
                }}
              >
                <X size={15} className="text-muted hover:text-ink" />
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-auto">
            <label className="flex items-center gap-2 rounded-none border border-line-strong bg-surface px-4 shadow-sm">
              <SlidersHorizontal size={14} className="text-muted" />
              <select value={area} onChange={(e) => setArea(e.target.value)} className="w-full cursor-pointer bg-transparent py-3 text-sm font-medium text-ink outline-none">
                <option value="all">All areas</option>
                {areas.filter((a) => a !== 'all').map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </label>
            <label className="flex items-center gap-2 rounded-none border border-line-strong bg-surface px-4 shadow-sm">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Max</span>
              <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="w-full cursor-pointer bg-transparent py-3 text-sm font-medium text-ink outline-none">
                <option value="all">Any price</option>
                {[1000,2500,5000,10000,25000].map((p) => <option key={p} value={p}>LKR {p.toLocaleString('en-LK')}</option>)}
              </select>
            </label>
            <label className="col-span-2 flex items-center gap-2 rounded-none border border-line-strong bg-surface px-4 shadow-sm sm:col-span-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="w-full cursor-pointer bg-transparent py-3 text-sm font-medium text-ink outline-none">
                {sortOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </label>
          </div>
        </div>

        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          <button
            onClick={() => setCategory('all')}
            className={`chip shrink-0 ${activeCategory === 'all' ? 'chip-active' : ''}`}
          >
            All gear
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`chip shrink-0 ${activeCategory === c.id ? 'chip-active' : ''}`}
            >
              <CategoryIcon name={c.icon} size={13} />
              {c.name}
            </button>
          ))}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
          <p className="text-sm text-muted">
            Showing <span className="font-semibold text-ink">{filtered.length}</span>{' '}
            {filtered.length === 1 ? 'result' : 'results'}
            {query && <> for “<span className="text-ink">{query}</span>”</>}
          </p>
          {(query || activeCategory !== 'all' || area !== 'all' || maxPrice !== 'all' || sort !== 'popular') && (
            <button onClick={clearAll} className="flex items-center gap-1 text-xs font-medium text-muted hover:text-ink">
              <X size={13} /> Clear
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        ) : (
          <div className="my-16 flex flex-col items-center border border-ink/10 bg-surface p-12 text-center shadow-card">
            <span className="grid h-14 w-14 place-items-center rounded-none bg-accent-soft text-accent">
              <PackageSearch size={24} />
            </span>
            <h3 className="display mt-5 text-2xl text-ink">No matches yet</h3>
            <p className="mt-2 max-w-sm text-sm text-muted">
              Try a different keyword or category. New gear is added every week.
            </p>
            <button onClick={clearAll} className="btn btn-brand mt-6">Reset search</button>
          </div>
        )}

        <div className="mb-6 flex flex-col items-center justify-between gap-4 border border-ink/10 bg-surface-alt p-6 sm:flex-row">
          <div>
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Can't find what you need?</h3>
            <p className="mt-1 text-sm text-muted">Tell us and we'll help you track down a provider.</p>
          </div>
          <Link to="/contact" className="btn btn-brand shrink-0">
            Request an item <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
