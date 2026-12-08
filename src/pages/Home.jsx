import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  PhoneCall,
  BadgeCheck,
  Sparkles,
  MapPin,
  Star,
  Plus,
} from 'lucide-react'
import { categories, featuredItems, items, formatLKR } from '@data/catalog'
import CategoryIcon from '@components/CategoryIcon'
import ItemCard from '@components/ItemCard'
import Reveal from '@components/Reveal'
import Seo from '@components/Seo'
import { providers } from '@data/providers'

const steps = [
  { icon: Search, title: 'Find what you need', text: 'Search by item or browse a category. Compare providers, prices and ratings in one place.' },
  { icon: PhoneCall, title: 'Call or WhatsApp', text: 'Reveal the contact numbers for every provider offering that item and message them directly.' },
  { icon: ShieldCheck, title: 'Agree & rent', text: 'Confirm availability, deposit and pickup or delivery. No middleman, no booking fee.' },
]

const features = [
  { icon: BadgeCheck, color: '#12343B', title: 'Verified providers', text: 'We highlight businesses with confirmed details so you can rent with confidence.' },
  { icon: PhoneCall, color: '#D96C4F', title: 'Direct contact', text: 'Call or WhatsApp providers straight away — no accounts, no waiting, no middlemen.' },
  { icon: ShieldCheck, color: '#2E6B4F', title: 'No booking fees', text: 'You agree the price and deposit directly with the provider. We never take a cut.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', { opacity: 0, y: 26, duration: 0.8, stagger: 0.08, ease: 'power3.out' })
      gsap.from('.hero-visual', { opacity: 0, y: 18, duration: 1, delay: 0.2, ease: 'power3.out' })
      gsap.from('.hero-stat', { opacity: 0, y: 14, duration: 0.6, stagger: 0.06, delay: 0.45, ease: 'power2.out' })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const onSearch = (e) => {
    e.preventDefault()
    navigate(`/browse${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  const heroItem = items.find((i) => i.slug === 'sony-a7-iii')
  const campItem = items.find((i) => i.slug === 'camping-tent-4p')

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

      <section ref={heroRef} className="relative overflow-hidden pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10 hero-glow" />
        <div className="pointer-events-none absolute right-[-8%] top-20 -z-10 hidden h-[520px] w-[520px] rounded-full border border-ink/[0.06] lg:block" />
        <div className="pointer-events-none absolute right-[2%] top-36 -z-10 hidden h-[340px] w-[340px] rounded-full border border-ink/[0.06] lg:block" />
        <div className="container-x">
          <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
            <div className="hero-copy">
              <span className="eyebrow">Sri Lanka&apos;s rental directory</span>
              <h1 className="display mt-6 text-[clamp(3.2rem,8vw,6.2rem)] text-ink">
                Borrow well.
                <br />
                <span className="text-accent italic">Own less.</span>
              </h1>
              <p className="mt-6 max-w-lg text-[16px] leading-relaxed text-muted sm:text-[17px]">
                Cameras, tools, camping kit and event gear — from real rental providers across the island. Find it, call them, get it done.
              </p>

              <form onSubmit={onSearch} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search cameras, drills, tents…"
                    className="field !h-[52px] !pl-11 !pr-4 !text-[15px]"
                  />
                </label>
                <button type="submit" className="btn btn-brand h-[52px] px-7">
                  Find gear <ArrowRight size={16} />
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">Popular</span>
                {['Camera', 'Tent', 'Generator', 'Projector'].map((t) => (
                  <button key={t} onClick={() => navigate(`/browse?q=${t}`)} className="border-b border-ink/20 pb-0.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent">
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5 border-t border-ink/10 pt-6">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[0, 1, 2, 3, 4].map((i) => <Star key={i} size={13} className="fill-amber text-amber" />)}
                  </div>
                  <span className="text-sm text-muted"><span className="font-semibold text-ink">4.8</span> average</span>
                </div>
                <span className="hidden h-4 w-px bg-ink/15 sm:block" />
                <p className="text-sm text-muted"><span className="font-semibold text-ink">{providers.length}+</span> local providers listed</p>
              </div>
            </div>

            <div className="hero-visual relative mx-auto w-full max-w-[540px]">
              <div className="relative border border-ink/12 bg-surface p-3 shadow-soft">
                <div className="absolute -top-3 left-6 z-10 bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  The simple way
                </div>
                <div className="bg-ink p-6 text-canvas sm:p-8">
                  <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
                    <div>
                      <p className="font-display text-2xl font-bold leading-tight text-canvas sm:text-3xl">Rent anything.<br />Own nothing.</p>
                      <p className="mt-2 text-sm text-canvas/55">No accounts. No booking fees.</p>
                    </div>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm bg-accent text-white">
                      <ArrowUpRight size={22} />
                    </span>
                  </div>

                  <div className="mt-5 space-y-0">
                    {[
                      { icon: Search, label: 'Browse gear', text: 'Find what you need by category or search.' },
                      { icon: PhoneCall, label: 'Contact provider', text: 'Call or WhatsApp them directly.' },
                      { icon: BadgeCheck, label: 'Rent & return', text: 'Agree terms, use it, bring it back.' },
                    ].map((s, i) => (
                      <div key={s.label} className="flex items-start gap-4 border-b border-white/10 py-4 last:border-0 last:pb-0">
                        <span className="mt-0.5 font-display text-lg font-bold text-accent/80">0{i + 1}</span>
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-sm bg-white/8 text-canvas">
                          <s.icon size={17} />
                        </span>
                        <div>
                          <div className="text-sm font-semibold text-canvas">{s.label}</div>
                          <div className="mt-0.5 text-[12px] leading-relaxed text-canvas/55">{s.text}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="border border-ink/10 bg-canvas px-4 py-3">
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Featured</div>
                    <div className="mt-1 text-sm font-semibold text-ink">{heroItem?.name}</div>
                    <div className="mt-0.5 text-xs text-accent">from {formatLKR(heroItem?.price)} / day</div>
                  </div>
                  <div className="border border-ink/10 bg-canvas px-4 py-3">
                    <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Also popular</div>
                    <div className="mt-1 text-sm font-semibold text-ink">{campItem?.name}</div>
                    <div className="mt-0.5 text-xs text-accent">from {formatLKR(campItem?.price)} / day</div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-3 top-16 hidden items-center gap-3 border border-ink/10 bg-surface px-4 py-3 shadow-card sm:-left-8 sm:flex">
                <span className="grid h-9 w-9 place-items-center rounded-sm bg-green/10 text-green"><BadgeCheck size={17} /></span>
                <div>
                  <div className="text-xs font-bold text-ink">Verified providers</div>
                  <div className="text-[10px] text-muted">Details checked publicly</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 border border-ink/10 bg-ink/10 gap-px sm:grid-cols-4">
            {[
              [String(providers.length) + '+', 'Providers'],
              ['6', 'Categories'],
              ['25+', 'Item types'],
              ['Islandwide', 'Coverage'],
            ].map(([v, l]) => (
              <div key={l} className="hero-stat bg-canvas px-5 py-6 sm:px-6">
                <div className="display text-3xl text-ink sm:text-4xl">{v}</div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="scroll-mt-24 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 border-b border-ink/10 pb-8 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Browse by category</span>
              <h2 className="display mt-4 max-w-2xl text-3xl text-ink sm:text-5xl">What do you need to get done?</h2>
            </div>
            <Link to="/browse" className="btn btn-outline w-fit">View all gear <ArrowUpRight size={16} /></Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const count = items.filter((it) => it.category === c.id).length
              return (
                <Reveal key={c.id} delay={i * 0.04}>
                  <Link to={`/browse?category=${c.id}`} className="group flex h-full flex-col border border-ink/10 bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-card">
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-sm" style={{ background: `${c.accent}14`, color: c.accent }}>
                        <CategoryIcon name={c.icon} size={22} />
                      </span>
                      <span className="font-display text-3xl font-bold text-ink/10 transition-colors group-hover:text-accent/30">0{i + 1}</span>
                    </div>
                    <h3 className="mt-8 font-display text-2xl font-bold text-ink">{c.name}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{c.blurb}</p>
                    <div className="mt-6 flex items-center justify-between border-t border-ink/8 pt-4">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{count} items</span>
                      <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
                        Browse <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-surface-alt/40 py-20 sm:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Popular right now</span>
              <h2 className="display mt-4 text-3xl text-ink sm:text-5xl">Most-rented gear</h2>
            </div>
            <Link to="/browse" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.08em] text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
              Browse everything <ArrowRight size={15} />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.slice(0, 6).map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <span className="eyebrow">Why LankaRent</span>
              <h2 className="display mt-4 text-3xl text-ink sm:text-5xl">Built for trust,<br />not transactions.</h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                We connect you straight to real rental businesses — so you get honest prices and speak to a human, not a booking form.
              </p>
              <div className="mt-8 border-l-2 border-accent pl-5">
                <p className="font-display text-xl italic leading-relaxed text-ink/80">“The right gear, for the right day, without owning it forever.”</p>
              </div>
            </div>
            <div className="grid gap-4">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={i * 0.05}>
                  <div className="flex gap-5 border border-ink/10 bg-surface p-6">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-sm" style={{ background: `${f.color}12`, color: f.color }}>
                      <f.icon size={22} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">{f.title}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-muted">{f.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 border-t border-ink/10 bg-ink py-20 text-canvas sm:py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow !text-accent before:!bg-accent">How it works</span>
              <h2 className="display mt-4 text-3xl text-canvas sm:text-5xl">Three steps. Zero hassle.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-canvas/60">
              LankaRent is a directory that connects you straight to rental providers. No accounts, no booking fees, no waiting.
            </p>
          </div>

          <div className="mt-12 grid gap-px bg-white/6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="h-full bg-ink p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-sm bg-accent text-white"><s.icon size={22} /></span>
                    <span className="font-display text-5xl font-bold text-white/8">0{i + 1}</span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-bold text-canvas">{s.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-canvas/60">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/browse" className="btn btn-brand">Start browsing <ArrowRight size={16} /></Link>
            <Link to="/list-gear" className="btn border border-white/25 text-canvas hover:bg-white/8">
              <Plus size={16} /> List your gear
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-x">
          <div className="border border-ink/10 bg-surface p-7 sm:p-10">
            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="eyebrow">Across the island</span>
                <h3 className="display mt-4 text-3xl text-ink sm:text-4xl">Renting where you actually are.</h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">Find providers in the cities people shoot, build, camp and celebrate in.</p>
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
        </div>
      </section>

      <section className="pb-8">
        <div className="container-x">
          <div className="relative overflow-hidden border border-ink/10 bg-[#EAE1D1] p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-10 -top-10 font-display text-[180px] font-bold leading-none text-ink/[0.04]">LR</div>
            <div className="relative grid items-start gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <span className="eyebrow">For providers</span>
                <h2 className="display mt-4 max-w-xl text-3xl text-ink sm:text-5xl">Have gear sitting idle? Put it to work.</h2>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
                  List your cameras, tools or equipment on LankaRent for free and get discovered by customers across Sri Lanka. You keep 100% of every rental.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to="/list-gear" className="btn btn-brand">List your gear — free <ArrowRight size={16} /></Link>
                  <Link to="/contact" className="btn btn-outline">Talk to us</Link>
                </div>
              </div>
              <div className="grid gap-px border border-ink/10 bg-ink/10">
                {[
                  ['Islandwide reach', 'Customers find you by category and location.'],
                  ['Direct calls', 'No commissions or payment middlemen.'],
                  ['Free to list', 'Upgrade to featured placement anytime.'],
                ].map(([t, d]) => (
                  <div key={t} className="bg-[#F6F1E8] p-5">
                    <div className="flex items-center gap-2 text-sm font-bold text-ink"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{t}</div>
                    <div className="mt-1.5 pl-3.5 text-[13px] leading-relaxed text-muted">{d}</div>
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
