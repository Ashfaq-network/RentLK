import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowUpRight, BadgeCheck, Clock, MapPin, Phone, MessageCircle, Star, Info } from 'lucide-react'
import Seo from '@components/Seo'
import ItemCard from '@components/ItemCard'
import { providers } from '@data/providers'
import { items } from '@data/catalog'
import { trackEvent } from '@lib/analytics'

export default function Provider() {
  const { id } = useParams()
  const provider = providers.find((p) => p.id === id)
  const [revealed, setRevealed] = useState(false)
  const providerItems = useMemo(() => items.filter((i) => i.providerIds.includes(id)), [id])

  if (!provider) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center pt-24 text-center">
        <Seo title="Provider not found" noindex />
        <h1 className="display text-4xl text-ink">Provider not found</h1>
        <Link to="/browse" className="btn btn-brand mt-6">Browse gear</Link>
      </div>
    )
  }

  const waMessage = encodeURIComponent(`Hi ${provider.name}, I found you on LankaRent. I'd like to ask about your rental availability.`)
  const track = (type) => trackEvent('provider_contact', { type, provider: provider.id, page: 'provider' })

  return (
    <div className="pt-28 md:pt-32">
      <Seo
        title={`${provider.name} — Rental Provider in ${provider.area}`}
        description={`${provider.name} in ${provider.area}. View available rental gear, contact numbers, WhatsApp, and details on LankaRent.`}
        path={`/provider/${provider.id}`}
      />
      <section className="container-x">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="eyebrow">Provider profile</span>
              {provider.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-green/10 px-2 py-0.5 text-[10px] font-semibold text-green">
                  <BadgeCheck size={11} /> Verified
                </span>
              )}
            </div>
            <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">{provider.name}</h1>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
              <span className="flex items-center gap-1.5"><Star size={14} className="fill-amber text-amber" /> {provider.rating.toFixed(1)} ({provider.reviews} reviews)</span>
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {provider.area}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {provider.hours}</span>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">{provider.address}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {revealed ? (
                <>
                  <a href={`tel:${provider.phones[0].replace(/\s/g, '')}`} onClick={() => track('call')} className="btn btn-outline"><Phone size={15} /> {provider.phones[0]}</a>
                  <a href={`https://wa.me/${provider.wa}?text=${waMessage}`} target="_blank" rel="noopener noreferrer" onClick={() => track('whatsapp')} className="btn btn-brand"><MessageCircle size={15} /> WhatsApp</a>
                </>
              ) : (
                <button onClick={() => { setRevealed(true); track('reveal') }} className="btn btn-brand"><Phone size={15} /> Show contact number</button>
              )}
              {provider.website && (
                <a href={provider.website} target="_blank" rel="noopener noreferrer" onClick={() => track('website')} className="btn btn-outline">Website <ArrowUpRight size={15} /></a>
              )}
              <Link to={`/claim-listing?provider=${provider.id}&name=${encodeURIComponent(provider.name)}`} className="btn btn-ghost">Claim/update listing</Link>
            </div>
            {revealed && provider.phones.length > 1 && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
                {provider.phones.slice(1).map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} onClick={() => track('call_alt')} className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-ink hover:border-ink"><Phone size={11} /> {p}</a>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-accent-soft p-7 sm:p-8">
            <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Before you rent</h2>
            <div className="mt-4 space-y-3 text-sm text-ink-soft">
              {['Confirm availability, total price, deposit and delivery/pickup.', 'Inspect equipment condition before paying.', 'Provider details are from public listings; verify directly.'].map((t) => (
                <div key={t} className="flex gap-3 rounded-xl bg-surface/70 p-3">
                  <Info size={15} className="mt-0.5 shrink-0 text-ink" />
                  <span>{t}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-muted">Last verified: {provider.lastVerified || 'recently'}. <Link to={`/claim-listing?provider=${provider.id}&name=${encodeURIComponent(provider.name)}`} className="underline decoration-line hover:text-ink">Claim/update listing</Link></p>
          </div>
        </div>

        <div className="mt-14 pb-10">
          <div className="flex items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <span className="eyebrow">Available gear</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Items from this provider</h2>
            </div>
            <span className="text-sm text-muted">{providerItems.length} items</span>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {providerItems.map((item, i) => <ItemCard key={item.id} item={item} index={i} />)}
          </div>
        </div>
      </section>
    </div>
  )
}
