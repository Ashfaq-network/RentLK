import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Star,
  MapPin,
  BadgeCheck,
  Phone,
  MessageCircle,
  Check,
  ChevronRight,
  Clock,
  Info,
  ArrowUpRight,
} from 'lucide-react'
import { getItem, getCategory, itemsByCategory } from '@data/catalog'
import { getProvider } from '@data/providers'
import CategoryIcon from '@components/CategoryIcon'
import ItemCard from '@components/ItemCard'
import Seo from '@components/Seo'
import { trackEvent } from '@lib/analytics'

function ProviderRow({ provider, item, index, forceReveal }) {
  const [revealed, setRevealed] = useState(false)
  const show = revealed || forceReveal
  const waMessage = encodeURIComponent(
    `Hi ${provider.name}, I found you on LankaRent. I'd like to rent "${item.name}". Is it available?`
  )
  const track = (type) => trackEvent('provider_contact', { type, provider: provider.id, item: item.slug })

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Link to={`/provider/${provider.id}`} className="font-display text-[15px] font-bold text-ink hover:underline decoration-accent decoration-2 underline-offset-2">{provider.name}</Link>
            {provider.verified && (
              <span className="inline-flex items-center gap-1 rounded-full bg-green/10 px-2 py-0.5 text-[10px] font-semibold text-green">
                <BadgeCheck size={11} /> Verified
              </span>
            )}
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Star size={11} className="fill-amber text-amber" />
              {provider.rating.toFixed(1)} ({provider.reviews})
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={11} /> {provider.area}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={11} /> {provider.hours}
            </span>
            <span className="text-[11px] text-muted">Checked {provider.lastVerified || 'recently'}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {show ? (
            <>
              <a href={`tel:${provider.phones[0].replace(/\s/g, '')}`} onClick={() => track('call')} className="btn btn-outline w-full sm:w-auto">
                <Phone size={14} /> {provider.phones[0]}
              </a>
              <a
                href={`https://wa.me/${provider.wa}?text=${waMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => track('whatsapp')}
                className="btn btn-brand w-full sm:w-auto"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </>
          ) : (
            <button onClick={() => { setRevealed(true); track('reveal') }} className="btn btn-brand w-full sm:w-auto">
              <Phone size={14} /> Show number
            </button>
          )}
        </div>
      </div>

      {show && provider.phones.length > 1 && (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-line pt-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">More numbers</span>
          {provider.phones.slice(1).map((p) => (
            <a
              key={p}
              href={`tel:${p.replace(/\s/g, '')}`}
              onClick={() => track('call_alt')}
              className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-ink hover:border-ink hover:text-ink"
            >
              <Phone size={11} /> {p}
            </a>
          ))}
              {provider.website && (
                <a
                  href={provider.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('website')}
                  className="inline-flex items-center gap-1 text-xs text-muted hover:text-ink"
                >
                  Website <ArrowUpRight size={12} />
                </a>
              )}
              <a
                href={`mailto:rootashfaq@gmail.com?subject=${encodeURIComponent(`Incorrect listing: ${provider.name} / ${item.name}`)}&body=${encodeURIComponent(`Please review this listing:\nProvider: ${provider.name}\nItem: ${item.name}\nIssue: `)}`}
                className="ml-auto text-[11px] text-muted underline decoration-line hover:text-ink"
              >
                Report incorrect info
              </a>
            </div>
          )}
    </motion.div>
  )
}

export default function ItemDetail() {
  const { slug } = useParams()
  const item = getItem(slug)
  const [revealAll, setRevealAll] = useState(false)
  const [reported, setReported] = useState(false)
  const [mobileRevealed, setMobileRevealed] = useState(false)

  const providers = useMemo(
    () => (item ? item.providerIds.map(getProvider).filter(Boolean) : []),
    [item]
  )

  if (!item) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center pt-24 text-center">
        <h1 className="display text-4xl text-ink">Item not found</h1>
        <p className="mt-2 text-sm text-muted">It may have been removed or renamed.</p>
        <Link to="/browse" className="btn btn-brand mt-6">Back to browse</Link>
      </div>
    )
  }

  const category = getCategory(item.category)
  const related = itemsByCategory(item.category).filter((i) => i.id !== item.id).slice(0, 3)
  const lowest = Math.min(...providers.map((p) => p.rating))

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${item.name} rental providers in Sri Lanka`,
    itemListElement: providers.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'LocalBusiness',
        name: p.name,
        telephone: p.phones[0],
        address: p.address,
        areaServed: p.area,
        url: p.website || `https://lankarent.vercel.app/provider/${p.id}`,
      },
    })),
  }

  return (
    <div className="pt-24 pb-24 md:pt-28 lg:pb-0">
      <Seo
        title={`${item.name} for rent in Sri Lanka`}
        description={`Rent ${item.name} from ${providers.length} providers in Sri Lanka. Compare contacts, call or WhatsApp directly on LankaRent.`}
        path={`/item/${item.slug}`}
        jsonLd={jsonLd}
      />
      <div className="container-x">
        <div className="flex flex-wrap items-center gap-1.5 py-5 text-xs text-muted">
          <Link to="/" className="hover:text-ink">Home</Link>
          <ChevronRight size={12} />
          <Link to="/browse" className="hover:text-ink">Browse</Link>
          <ChevronRight size={12} />
          <Link to={`/browse?category=${item.category}`} className="hover:text-ink">
            {category?.name}
          </Link>
          <ChevronRight size={12} />
          <span className="text-ink">{item.name}</span>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
              <div className="flex aspect-[16/11] w-full flex-col items-center justify-center bg-grid p-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-2xl border border-line bg-surface text-ink shadow-card">
                  <CategoryIcon name={category?.icon} size={40} />
                </span>
                <span className="mt-5 inline-flex rounded-full bg-accent px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink">
                  {category?.name}
                </span>
                <p className="mt-4 max-w-sm text-sm text-muted">{item.tagline}</p>
              </div>
            </div>

            <div className="mt-7">
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/browse?category=${item.category}`}
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold"
                  style={{ background: `${category?.accent}16`, color: category?.accent }}
                >
                  <CategoryIcon name={category?.icon} size={12} />
                  {category?.name}
                </Link>
                <span className="inline-flex items-center gap-1 rounded-full bg-green/10 px-3 py-1 text-[11px] font-semibold text-green">
                  <BadgeCheck size={12} /> {providers.length} providers available
                </span>
              </div>

              <h1 className="display mt-4 text-4xl text-ink sm:text-5xl">{item.name}</h1>
              <p className="mt-2 text-base text-muted">{item.tagline}</p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-soft">
                {item.description}
              </p>

              <div className="mt-8 rounded-2xl border border-line bg-surface p-5 shadow-card sm:p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">
                  What's included
                </h3>
                <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {item.specs.map((s) => (
                    <div key={s} className="flex items-center gap-2.5 text-sm text-ink-soft">
                      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-ink">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface p-6 shadow-card">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
                Starting from
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-sm font-semibold text-muted">LKR</span>
                <span className="display text-4xl text-ink">{item.price.toLocaleString('en-LK')}</span>
                <span className="text-sm text-muted">/ day</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Final price, deposit and delivery are set by each provider. Confirm directly.
              </p>

              <div className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted">Providers</span>
                  <span className="font-semibold text-ink">{providers.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Lowest rating</span>
                  <span className="flex items-center gap-1 font-semibold text-ink">
                    <Star size={12} className="fill-amber text-amber" /> {lowest.toFixed(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted">Booking</span>
                  <span className="font-semibold text-ink">Direct with provider</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setRevealAll(true)
                  setMobileRevealed(true)
                  trackEvent('provider_contact', { type: 'reveal_all', item: item.slug })
                  document.getElementById('providers')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
                className="btn btn-brand mt-5 w-full"
              >
                <Phone size={15} /> Get contact numbers
              </button>
              <p className="mt-3 flex items-start gap-1.5 text-[11px] leading-relaxed text-muted">
                <Info size={13} className="mt-0.5 shrink-0" />
                LankaRent doesn't handle payments. You agree terms directly with the provider.
              </p>
              <a
                href={`mailto:rootashfaq@gmail.com?subject=${encodeURIComponent(`Incorrect listing: ${item.name}`)}&body=${encodeURIComponent(`Item: ${item.name}\nURL: https://lankarent.vercel.app/item/${item.slug}\nIssue: `)}`}
                className="mt-3 inline-block text-[11px] text-muted underline decoration-line hover:text-ink"
              >
                Report incorrect listing
              </a>
            </div>
          </div>
        </div>

        <section id="providers" className="scroll-mt-24 py-14">
          <div className="flex flex-col justify-between gap-3 border-b border-line pb-5 sm:flex-row sm:items-end">
            <div>
              <span className="eyebrow">Contact providers</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                {providers.length} places to rent this
              </h2>
            <p className="mt-1.5 max-w-lg text-sm text-muted">
              Call or WhatsApp each provider to check availability. Numbers are shown when you tap.
              Details are from public listings — confirm before paying.
            </p>
            </div>
            {!revealAll && providers.length > 0 && (
              <button onClick={() => setRevealAll(true)} className="btn btn-outline w-fit">
                Reveal all numbers
              </button>
            )}
          </div>

          <div className="mt-5 space-y-3">
            {providers.map((p, i) => (
              <ProviderRow key={p.id} provider={p} item={item} index={i} forceReveal={revealAll} />
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="pb-24 lg:pb-10">
            <div className="flex items-end justify-between border-t border-line pt-8">
              <h2 className="display text-2xl text-ink sm:text-3xl">You might also need</h2>
              <Link to={`/browse?category=${item.category}`} className="link-arrow hidden sm:inline-flex">
                View category <ArrowUpRight size={14} />
              </Link>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r, i) => (
                <ItemCard key={r.id} item={r} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-xl items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">From</div>
            <div className="truncate text-sm font-bold text-ink">LKR {item.price.toLocaleString('en-LK')} <span className="font-normal text-muted">/ day</span></div>
          </div>
          {providers[0] && mobileRevealed ? (
            <a href={`tel:${providers[0].phones[0].replace(/\s/g, '')}`} onClick={() => trackEvent('provider_contact', { type: 'call_mobile', provider: providers[0].id, item: item.slug })} className="btn btn-brand shrink-0"><Phone size={15} /> Call</a>
          ) : (
            <button onClick={() => { setRevealAll(true); setMobileRevealed(true); trackEvent('provider_contact', { type: 'reveal_all_mobile', item: item.slug }); document.getElementById('providers')?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }} className="btn btn-brand shrink-0"><Phone size={15} /> Get numbers</button>
          )}
        </div>
      </div>
    </div>
  )
}
