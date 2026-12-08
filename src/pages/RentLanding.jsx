import { Link, useParams } from 'react-router-dom'
import { ArrowRight, MapPin, Search } from 'lucide-react'
import Seo from '@components/Seo'
import ItemCard from '@components/ItemCard'
import { categories, items, formatLKR } from '@data/catalog'
import { getProvider } from '@data/providers'

export const areas = ['Colombo', 'Kandy', 'Galle', 'Negombo', 'Kurunegala']

const norm = (s) => s.toLowerCase()
const categoryMatches = (item, categoryId) => categoryId === 'all' || item.category === categoryId
const areaMatches = (item, area) => !area || item.providerIds.map(getProvider).filter(Boolean).some((p) => norm(p.area).includes(norm(area)))

export function getLandingData(categoryId, area) {
  const category = categoryId === 'all' ? null : categories.find((c) => c.id === categoryId)
  const list = items.filter((i) => categoryMatches(i, categoryId) && areaMatches(i, area))
  const providerCount = new Set(list.flatMap((i) => i.providerIds)).size
  const minPrice = list.length ? Math.min(...list.map((i) => i.price)) : null
  return { category, list, providerCount, minPrice }
}

export default function RentLanding() {
  const { category: categoryId = 'all', area } = useParams()
  const safeCategory = categoryId === 'all' || categories.some((c) => c.id === categoryId) ? categoryId : null
  const safeArea = !area || areas.map(norm).includes(norm(area)) ? area : null
  if (!safeCategory || (area && !safeArea)) {
    return <div className="container-x pt-32"><h1 className="display text-4xl sm:text-5xl text-ink">Page not found</h1><Link to="/browse" className="btn btn-brand mt-6">Browse gear</Link></div>
  }

  const { category, list, providerCount, minPrice } = getLandingData(safeCategory, safeArea)
  const areaLabel = safeArea ? safeArea.charAt(0).toUpperCase() + safeArea.slice(1) : 'Sri Lanka'
  const name = category ? category.name : 'Rental gear'
  const title = category ? `${category.name} rental in ${areaLabel}` : `Equipment rental in ${areaLabel}`
  const desc = `Find ${name.toLowerCase()} for rent in ${areaLabel}. Compare ${providerCount} providers, check prices, and contact them directly on LankaRent.`
  const path = safeArea ? `/rent/${safeCategory}/${norm(safeArea)}` : `/rent/${safeCategory}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    itemListElement: list.slice(0, 20).map((item, i) => ({ '@type': 'ListItem', position: i + 1, url: `https://lankarent.vercel.app/item/${item.slug}`, name: item.name })),
  }

  return (
    <div className="pt-28 md:pt-32">
      <Seo title={title} description={desc} path={path} jsonLd={jsonLd} />
      <section className="container-x">
        <span className="eyebrow">Local rentals</span>
        <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">{desc} {minPrice ? `Prices start from ${formatLKR(minPrice)} / day.` : ''}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <div className="rounded-none border border-line bg-surface px-4 py-2 text-muted"><span className="font-semibold text-ink">{list.length}</span> items</div>
          <div className="rounded-none border border-line bg-surface px-4 py-2 text-muted"><span className="font-semibold text-ink">{providerCount}</span> providers</div>
          <div className="rounded-none border border-line bg-surface px-4 py-2 text-muted flex items-center gap-1.5"><MapPin size={14} /> {areaLabel}</div>
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {areas.map((a) => (
            <Link key={a} to={`/rent/${safeCategory}/${norm(a)}`} className={`chip ${norm(safeArea || '') === norm(a) ? 'chip-active' : ''}`}>{a}</Link>
          ))}
          <Link to={`/rent/${safeCategory}`} className={`chip ${!safeArea ? 'chip-active' : ''}`}>All Sri Lanka</Link>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={`/rent/all${safeArea ? `/${norm(safeArea)}` : ''}`} className={`chip ${safeCategory === 'all' ? 'chip-active' : ''}`}>All categories</Link>
          {categories.map((c) => (
            <Link key={c.id} to={`/rent/${c.id}${safeArea ? `/${norm(safeArea)}` : ''}`} className={`chip ${safeCategory === c.id ? 'chip-active' : ''}`}>{c.name}</Link>
          ))}
        </div>

        {list.length ? (
          <div className="mt-8 grid gap-5 pb-10 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}
          </div>
        ) : (
          <div className="my-12 border border-ink/10 bg-surface p-10 text-center shadow-card">
            <Search size={24} className="mx-auto text-muted" />
            <h2 className="display mt-4 text-2xl text-ink">No listings in this area yet</h2>
            <p className="mt-2 text-sm text-muted">Try another area or browse all available gear.</p>
            <Link to="/browse" className="btn btn-brand mt-5">Browse all gear <ArrowRight size={16} /></Link>
          </div>
        )}
      </section>
    </div>
  )
}
