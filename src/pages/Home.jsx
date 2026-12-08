import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { Search, ArrowRight, ArrowUpRight, PhoneCall, BadgeCheck, ShieldCheck, MapPin, Plus, Star } from 'lucide-react'
import { categories, featuredItems, items, formatLKR } from '@data/catalog'
import { providers } from '@data/providers'
import CategoryIcon from '@components/CategoryIcon'
import ItemCard from '@components/ItemCard'
import Reveal from '@components/Reveal'
import Seo from '@components/Seo'

const steps = [
  { num: '01', icon: Search, title: 'Find the gear', text: 'Search by item or open a category. Compare real providers, prices and areas in one place.' },
  { num: '02', icon: PhoneCall, title: 'Call direct', text: 'Reveal the number and talk to the provider on call or WhatsApp. No account, no middleman.' },
  { num: '03', icon: ShieldCheck, title: 'Rent & return', text: 'Agree on price, deposit and pickup. Use it for the job. Bring it back when you’re done.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', { opacity: 0, y: 24, duration: 0.7, stagger: 0.07, ease: 'power3.out' })
      gsap.from('.hero-panel', { opacity: 0, x: 24, duration: 0.8, delay: 0.15, ease: 'power3.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const onSearch = (e) => {
    e.preventDefault()
    navigate(`/browse${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'LankaRent',
    url: 'https://lankarent.vercel.app',
    email: 'rootashfaq@gmail.com',
    telephone: '+94778457655',
    areaServed: 'LK',
    description: 'Sri Lanka rental directory connecting customers with verified gear providers.',
  }

  return (
    <div>
      <Seo title="Rent anything in Sri Lanka" description="Rent cameras, tools, camping gear and event equipment from trusted providers across Sri Lanka. Compare providers and contact them directly." path="/" jsonLd={orgJsonLd} />

      <section ref={heroRef} className="border-b border-ink/10 pt-28 md:pt-32">
        <div className="container-x">
          <div className="grid gap-0 border-x border-t border-ink/15 bg-surface lg:grid-cols-[1.15fr_0.85fr]">
            <div className="border-b border-ink/15 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
              <div className="hero-stagger eyebrow">Rental counter / Sri Lanka</div>
              <h1 className="hero-stagger display mt-6 max-w-3xl text-[clamp(3.1rem,7.5vw,6rem)] text-ink">
                RENT THE GEAR.
                <br />
                <span className="text-accent">SKIP THE BUY.</span>
              </h1>
              <p className="hero-stagger mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                Cameras, tools, camping kit and event equipment from real providers across the island. Search it. Call them. Rent it for the day.
              </p>

              <form onSubmit={onSearch} className="hero-stagger mt-8 border-[1.5px] border-ink bg-canvas p-2 shadow-[6px_6px_0_rgba(26,26,24,0.06)] sm:p-3">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label className="relative flex-1">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-muted">/</span>
                    <Search size={17} className="pointer-events-none absolute left-9 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search camera, drill, tent, projector..."
                      className="h-[52px] w-full border border-ink/15 bg-surface pl-14 pr-4 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-accent"
                    />
                  </label>
                  <button type="submit" className="btn btn-brand h-[52px] px-7">
                    Find gear <ArrowRight size={16} />
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">Quick</span>
                  {['Camera', 'Drill', 'Tent', 'Generator'].map((t) => (
                    <button key={t} type="button" onClick={() => navigate(`/browse?q=${t}`)} className="border border-ink/15 bg-surface px-2.5 py-1 font-mono text-[11px] text-ink hover:border-ink hover:bg-ink hover:text-canvas">
                      {t}
                    </button>
                  ))}
                </div>
              </form>

              <div className="hero-stagger mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-ink/10 pt-5 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                <span className="flex items-center gap-2"><span className="h-2 w-2 bg-green" />No booking fees</span>
                <span className="flex items-center gap-2"><span className="h-2 w-2 bg-accent" />Direct provider contact</span>
                <span className="flex items-center gap-2"><span className="h-2 w-2 bg-ink" />{providers.length}+ providers</span>
              </div>
            </div>

            <div className="hero-panel bg-ink p-6 text-canvas sm:p-8 lg:p-10">
              <div className="flex items-start justify-between gap-4 border-b border-white/12 pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">How it works</p>
                  <h2 className="mt-3 font-display text-3xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-4xl">Three moves.<br />That’s it.</h2>
                </div>
                <div className="grid h-12 w-12 place-items-center border border-white/15 bg-accent text-white">
                  <ArrowUpRight size={22} />
                </div>
              </div>

              <div className="mt-2">
                {steps.map((s) => (
                  <div key={s.num} className="grid grid-cols-[auto_1fr] gap-4 border-b border-white/10 py-5 last:border-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <span className="font-mono text-xs text-accent">{s.num}</span>
                      <span className="grid h-10 w-10 place-items-center border border-white/12 bg-white/5 text-canvas"><s.icon size={18} /></span>
                    </div>
                    <div>
                      <div className="text-base font-semibold text-canvas">{s.title}</div>
                      <p className="mt-1 text-[13px] leading-relaxed text-canvas/62">{s.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-px bg-white/10">
                <div className="bg-[#232321] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/45">Average rating</div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="font-display text-2xl font-bold text-canvas">4.8</span>
                    <Star size={14} className="fill-amber text-amber" />
                  </div>
                </div>
                <div className="bg-[#232321] p-4">
                  <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-canvas/45">Coverage</div>
                  <div className="mt-2 font-display text-2xl font-bold text-canvas">Islandwide</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 border-x border-b border-ink/15 bg-ink/10 gap-px md:grid-cols-4">
            {[
              { v: `${providers.length}+`, l: 'Providers listed' },
              { v: `${categories.length}`, l: 'Categories' },
              { v: `${items.length}+`, l: 'Item types' },
              { v: '0%', l: 'Booking fee' },
            ].map((s) => (
              <div key={s.l} className="bg-canvas px-5 py-5 sm:px-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{s.l}</div>
                <div className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-ink sm:text-4xl">{s.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-5 border-b border-ink/15 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">Catalog</span>
              <h2 className="display mt-4 text-4xl text-ink sm:text-6xl">PICK A CATEGORY.</h2>
            </div>
            <Link to="/browse" className="btn btn-outline w-fit">All items <ArrowUpRight size={16} /></Link>
          </div>

          <div className="mt-0 divide-y divide-ink/10 border-b border-ink/10">
            {categories.map((c, i) => {
              const count = items.filter((it) => it.category === c.id).length
              return (
                <Reveal key={c.id} delay={i * 0.03}>
                  <Link to={`/browse?category=${c.id}`} className="group grid items-center gap-4 py-5 transition-colors hover:bg-surface sm:grid-cols-[72px_1fr_auto] sm:py-6">
                    <div className="flex items-center gap-4 sm:block">
                      <span className="font-mono text-xs text-muted">0{i + 1}</span>
                      <span className="mt-0 grid h-11 w-11 place-items-center border border-ink/12 bg-surface-alt text-ink group-hover:border-accent group-hover:text-accent sm:mt-3">
                        <CategoryIcon name={c.icon} size={20} />
                      </span>
                    </div>
                    <div>
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-2xl font-bold tracking-[-0.03em] text-ink sm:text-3xl">{c.name}</h3>
                        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">{count} items</span>
                      </div>
                      <p className="mt-1 max-w-2xl text-sm text-muted">{c.blurb}</p>
                    </div>
                    <div className="hidden items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-ink sm:inline-flex">
                      Browse <ArrowRight size={15} className="text-accent transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface-alt/50 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="eyebrow">In demand</span>
              <h2 className="display mt-4 text-4xl text-ink sm:text-6xl">POPULAR GEAR.</h2>
            </div>
            <Link to="/browse" className="inline-flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              View full catalog <ArrowRight size={14} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.slice(0, 6).map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="eyebrow">Why it works</span>
              <h2 className="display mt-4 text-4xl text-ink sm:text-6xl">A DIRECTORY,<br />NOT A MIDDLEMAN.</h2>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
                LankaRent puts real rental providers in front of people who need gear. You compare, you call, you agree on the terms. Simple.
              </p>
              <div className="mt-8 border border-ink/15 bg-ink p-6 text-canvas">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">The point</p>
                <p className="mt-3 font-display text-2xl font-bold leading-tight tracking-[-0.02em]">Use what you need.<br />Return when done.</p>
              </div>
            </div>

            <div className="grid gap-0 border border-ink/15 bg-surface">
              {[
                { icon: BadgeCheck, title: 'Publicly checked providers', text: 'Listings are compiled from public business sources and marked with a checked date where available.', tag: 'TRUST' },
                { icon: PhoneCall, title: 'Direct line to the provider', text: 'No booking wall. Call or WhatsApp the person who actually has the gear.', tag: 'DIRECT' },
                { icon: ShieldCheck, title: 'No platform cut', text: 'You agree price and deposit directly. LankaRent doesn’t take a commission from your rental.', tag: '0% FEE' },
              ].map((f, i) => (
                <Reveal key={f.title} delay={i * 0.05}>
                  <div className="flex gap-5 border-b border-ink/10 p-6 last:border-b-0 sm:p-7">
                    <span className="grid h-12 w-12 shrink-0 place-items-center border border-ink/12 bg-accent-soft text-accent"><f.icon size={22} /></span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">{f.title}</h3>
                        <span className="border border-ink/15 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">{f.tag}</span>
                      </div>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface-alt/40 py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col gap-6 border border-ink/15 bg-surface p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow">Locations</span>
              <h2 className="display mt-4 text-3xl text-ink sm:text-5xl">WHERE ARE YOU RENTING?</h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">Jump into local rental pages by area.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Colombo', 'Kandy', 'Galle', 'Negombo', 'Kurunegala'].map((c) => (
                <Link key={c} to={`/rent/all/${c.toLowerCase()}`} className="chip">
                  <MapPin size={13} className="text-accent" /> {c}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="grid gap-0 border-[1.5px] border-ink bg-surface lg:grid-cols-[1.1fr_0.9fr]">
            <div className="border-b border-ink/15 p-7 sm:p-10 lg:border-b-0 lg:border-r">
              <span className="eyebrow">For providers</span>
              <h2 className="display mt-4 max-w-xl text-4xl text-ink sm:text-6xl">GOT GEAR SITTING IDLE?</h2>
              <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                List your cameras, tools or equipment on LankaRent for free. Get found by people already looking to rent. Keep 100% of what you earn.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/list-gear" className="btn btn-brand">List your gear <ArrowRight size={16} /></Link>
                <Link to="/contact" className="btn btn-outline">Talk to us</Link>
              </div>
            </div>
            <div className="bg-accent p-7 text-white sm:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/70">Provider perks</p>
              <div className="mt-6 space-y-5">
                {[
                  ['Free listing', 'No setup cost. No monthly fee to be listed.'],
                  ['Direct leads', 'Customers call or WhatsApp you directly.'],
                  ['Local visibility', 'Show up by category and area across Sri Lanka.'],
                ].map((x) => (
                  <div key={x[0]} className="border-t border-white/20 pt-4">
                    <div className="font-display text-xl font-bold tracking-[-0.02em]">{x[0]}</div>
                    <div className="mt-1 text-sm text-white/75">{x[1]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
