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
  { icon: BadgeCheck, color: '#111111', title: 'Verified providers', text: 'We highlight businesses with confirmed details so you can rent with confidence.' },
  { icon: PhoneCall, color: '#00a32a', title: 'Direct contact', text: 'Call or WhatsApp providers straight away — no accounts, no waiting, no middlemen.' },
  { icon: ShieldCheck, color: '#dba617', title: 'No booking fees', text: 'You agree the price and deposit directly with the provider. We never take a cut.' },
]

export default function Home() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const heroRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-copy > *', {
        opacity: 0,
        y: 22,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
      })
      gsap.from('.hero-visual', {
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        delay: 0.15,
        ease: 'power3.out',
      })
    }, heroRef)
    return () => ctx.revert()
  }, [])

  const onSearch = (e) => {
    e.preventDefault()
    navigate(`/browse${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`)
  }

  const heroItem = items.find((i) => i.slug === 'sony-a7-iii')
  const heroCat = categories.find((c) => c.id === heroItem?.category)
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
      {/* ---------------- HERO ---------------- */}
      <section ref={heroRef} className="relative overflow-hidden pt-28 md:pt-36">
        <div className="pointer-events-none absolute inset-0 -z-10 hero-glow" />
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />

        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="hero-copy">
              <h1 className="display text-[clamp(2.8rem,6.5vw,4.8rem)]">
                Rent anything.
                <br />
                <span className="text-gradient">Own nothing.</span>
              </h1>

              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
                Cameras, power tools, camping kit and event gear — rented by the day from trusted
                providers across Sri Lanka.
              </p>

              <form
                onSubmit={onSearch}
                className="mt-7 flex max-w-lg items-center gap-2 rounded-2xl border border-line bg-surface p-2 pl-4 shadow-card focus-within:border-ink"
              >
                <Search size={18} className="shrink-0 text-muted" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search cameras, drills, tents…"
                  className="w-full bg-transparent py-2 text-sm text-ink outline-none placeholder:text-muted/70"
                />
                <button type="submit" className="btn btn-brand shrink-0">
                  Search
                </button>
              </form>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-muted">Popular:</span>
                {['Camera', 'Tent', 'Generator', 'Projector'].map((t) => (
                  <button
                    key={t}
                    onClick={() => navigate(`/browse?q=${t}`)}
                    className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:text-ink"
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex -space-x-2">
                  {['#111111', '#00a32a', '#dba617', '#c8f135'].map((c) => (
                    <span
                      key={c}
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-canvas text-[10px] font-bold text-white"
                      style={{ background: c }}
                    >
                      ✓
                    </span>
                  ))}
                </div>
                <div className="text-xs text-muted">
                  <span className="flex items-center gap-1 font-semibold text-ink">
                    <Star size={12} className="fill-amber text-amber" /> 4.8 average
                  </span>
                  from 40+ local providers
                </div>
              </div>
            </div>

            {/* hero visual */}
            <div className="hero-visual relative mx-auto w-full max-w-md">
              <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-lift">
                <div className="flex aspect-[4/5] w-full flex-col justify-between rounded-2xl bg-ink p-6 text-white sm:p-8">
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white/70">
                      How renting works
                    </span>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent text-ink">
                      <ArrowUpRight size={20} />
                    </span>
                  </div>

                  <div className="space-y-3">
                    {[
                      { icon: Search, label: 'Browse gear', text: 'Find what you need' },
                      { icon: PhoneCall, label: 'Contact provider', text: 'Call or WhatsApp directly' },
                      { icon: BadgeCheck, label: 'Rent & return', text: 'Agree terms, use it, return' },
                    ].map((s, i) => (
                      <div key={s.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent text-ink">
                          <s.icon size={18} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-white">{s.label}</div>
                          <div className="text-[11px] text-white/55">{s.text}</div>
                        </div>
                        <span className="text-xs font-bold text-accent">0{i + 1}</span>
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-accent p-4 text-ink">
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-ink/60">LankaRent</div>
                    <div className="mt-1 text-lg font-extrabold tracking-tight">Rent anything. Own nothing.</div>
                  </div>
                </div>
              </div>

              <div className="animate-float absolute -left-4 top-10 flex items-center gap-2.5 rounded-2xl border border-line bg-surface/95 px-3.5 py-2.5 shadow-lift backdrop-blur sm:-left-8">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-green/10 text-green">
                  <BadgeCheck size={17} />
                </span>
                <div>
                  <div className="text-xs font-bold text-ink">Verified provider</div>
                  <div className="text-[10px] text-muted">Trusted by locals</div>
                </div>
              </div>

              <div className="animate-float-slow absolute -right-3 bottom-16 w-[190px] rounded-2xl border border-line bg-surface/95 p-3 shadow-lift backdrop-blur sm:-right-6">
                <div className="flex items-center gap-2">
                  <span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: '#00a32a18', color: '#00a32a' }}>
                    <CategoryIcon name="Tent" size={15} />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-semibold text-ink">{campItem.name}</div>
                    <div className="text-[10px] text-muted">{formatLKR(campItem.price)} / day</div>
                  </div>
                </div>
              </div>

              <div className="animate-float absolute -bottom-4 left-6 rounded-2xl border border-line bg-ink px-4 py-2.5 text-white shadow-lift">
                <div className="text-[10px] uppercase tracking-wide text-white/60">Featured gear</div>
                <div className="text-xs font-semibold">from {formatLKR(heroItem.price)} / day</div>
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card sm:grid-cols-4">
            {[
              ['40+', 'Providers'],
              ['6', 'Categories'],
              ['25+', 'Item types'],
              ['Islandwide', 'Coverage'],
            ].map(([v, l]) => (
              <div key={l} className="bg-surface px-5 py-5 text-center">
                <div className="display text-2xl text-ink sm:text-3xl">{v}</div>
                <div className="mt-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section id="categories" className="scroll-mt-24 py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Browse by category</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                What do you need today?
              </h2>
            </div>
            <Link to="/browse" className="btn btn-outline w-fit">
              View all gear <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c, i) => {
              const count = items.filter((it) => it.category === c.id).length
              return (
                <Reveal key={c.id} delay={i * 0.04}>
                  <Link
                    to={`/browse?category=${c.id}`}
                    className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-line p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
                    style={{ background: `${c.accent}0a` }}
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                      style={{ background: c.accent }}
                    >
                      <CategoryIcon name={c.icon} size={22} />
                    </span>
                    <div className="flex-1">
                      <h3 className="font-display text-[15px] font-bold text-ink">{c.name}</h3>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-muted">{c.blurb}</p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold" style={{ color: c.accent }}>
                        {count} items
                        <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section className="pb-8">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Popular right now</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Most-rented gear</h2>
            </div>
            <Link to="/browse" className="link-arrow w-fit">
              Browse everything <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.slice(0, 6).map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- WHY ---------------- */}
      <section className="py-20">
        <div className="container-x">
          <div className="mx-auto max-w-xl text-center">
            <span className="eyebrow justify-center">Why LankaRent</span>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
              Built for trust, not transactions.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              We connect you straight to real rental businesses — so you get honest prices and
              speak to a human.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <span
                    className="grid h-12 w-12 place-items-center rounded-xl"
                    style={{ background: `${f.color}14`, color: f.color }}
                  >
                    <f.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{f.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section id="how" className="scroll-mt-24 pb-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">How it works</span>
              <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">Three steps. Zero hassle.</h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              LankaRent is a directory that connects you straight to rental providers. No accounts,
              no booking fees, no waiting.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06}>
                <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-6 shadow-card">
                  <span className="absolute right-5 top-4 font-display text-5xl font-extrabold text-line">
                    0{i + 1}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-ink">
                    <s.icon size={22} />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/browse" className="btn btn-brand">
              Start browsing <ArrowRight size={16} />
            </Link>
            <Link to="/list-gear" className="btn btn-outline">
              <Plus size={16} /> List your gear
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- LOCATIONS ---------------- */}
      <section className="pb-20">
        <div className="container-x">
          <div className="rounded-2xl border border-line bg-surface p-6 shadow-card sm:p-8">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-ink">
                  <MapPin size={20} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Renting across the island</h3>
                  <p className="text-xs text-muted">Providers in the cities you actually shoot and build in.</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {['Colombo', 'Kandy', 'Galle', 'Negombo', 'Kurunegala'].map((c) => (
                  <Link
                    key={c}
                    to={`/rent/all/${c.toLowerCase()}`}
                    className="rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink hover:text-ink"
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROVIDER CTA ---------------- */}
      <section className="pb-4">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111] via-[#1a1a1a] to-[#2a2a28] p-8 shadow-card sm:p-12">
            <div className="pointer-events-none absolute inset-0 bg-grid opacity-20" />
            <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white">
                  <Sparkles size={13} /> For providers
                </span>
                <h2 className="display mt-4 max-w-xl text-3xl text-white sm:text-4xl">
                  Have gear sitting idle? Put it to work.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75">
                  List your cameras, tools or equipment on LankaRent for free and get discovered by
                  customers across Sri Lanka. You keep 100% of every rental.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link to="/list-gear" className="btn bg-white text-ink hover:bg-accent-dark">
                    List your gear — free <ArrowRight size={16} />
                  </Link>
                  <Link to="/contact" className="btn border border-white/40 text-white hover:bg-white/10">
                    Talk to us
                  </Link>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {[
                  ['Islandwide reach', 'Customers find you by category and location.'],
                  ['Direct calls', 'No commissions or payment middlemen.'],
                  ['Free to list', 'Upgrade to featured placement anytime.'],
                ].map(([t, d]) => (
                  <div key={t} className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                    <div className="text-sm font-semibold text-white">{t}</div>
                    <div className="text-xs text-white/65">{d}</div>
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
