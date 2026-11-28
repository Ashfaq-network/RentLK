import { Link } from 'react-router-dom'
import { ArrowRight, Info, BadgeCheck, Users, MapPin } from 'lucide-react'
import Reveal from '@components/Reveal'
import Seo from '@components/Seo'

const values = [
  { icon: Users, color: '#111111', title: 'Access over ownership', text: 'Most gear gets used a handful of times. Renting makes it affordable and sustainable.' },
  { icon: BadgeCheck, color: '#00a32a', title: 'Local and direct', text: 'We connect you straight to real businesses — no middlemen, no hidden markups.' },
  { icon: MapPin, color: '#dba617', title: 'Built for Sri Lanka', text: 'From Colombo studios to Galle beaches and Kandy events, gear is closer than you think.' },
]

export default function About() {
  return (
    <div className="pt-28 md:pt-32">
      <Seo title="About LankaRent" description="LankaRent is a Sri Lanka rental directory connecting people with local providers for cameras, tools, camping and event gear." path="/about" />
      <section className="container-x">
        <div className="max-w-3xl">
          <span className="eyebrow">About LankaRent</span>
          <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">
            Why buy it, when you can <span className="text-gradient">rent it?</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            LankaRent is a directory that helps people across Sri Lanka find and rent the things they
            only need occasionally — cameras, tools, camping gear and event equipment — from local
            providers they can trust.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.05}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6 shadow-card">
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl"
                  style={{ background: `${v.color}14`, color: v.color }}
                >
                  <v.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{v.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12 grid gap-8 rounded-2xl border border-line bg-surface p-8 shadow-card md:grid-cols-2 md:p-12">
          <div>
            <span className="eyebrow">How it works</span>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">A directory, not a rental company.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Providers list their gear, you find what you need, and you agree the details directly
              with them. That keeps prices honest and the whole process fast.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/browse" className="btn btn-brand">Browse gear <ArrowRight size={16} /></Link>
              <Link to="/list-gear" className="btn btn-outline">List your gear</Link>
            </div>
          </div>

          <div className="grid gap-3">
            {[
              ['No booking fees', 'You pay the provider directly — never us.'],
              ['You set the terms', 'Providers decide price, deposit and delivery.'],
              ['Islandwide', 'Colombo, Kandy, Galle, Jaffna and beyond.'],
              ['Verified where possible', 'We highlight providers with confirmed details.'],
            ].map(([t, d], i) => (
              <div key={t} className="flex items-start gap-3 rounded-xl border border-line bg-canvas p-4">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-[11px] font-bold text-ink">
                  {i + 1}
                </span>
                <div>
                  <div className="text-sm font-semibold text-ink">{t}</div>
                  <div className="mt-0.5 text-xs text-muted">{d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-3xl items-start gap-3 rounded-2xl border border-line bg-accent-soft p-5 text-xs leading-relaxed text-muted">
          <Info size={16} className="mt-0.5 shrink-0 text-ink" />
          <p>
            Provider names and contact details on LankaRent are compiled from publicly available
            business listings and websites. While we do our best to keep them current, availability
            and pricing change. Always confirm directly with the provider before renting, and never
            pay a deposit without verifying the business.
          </p>
        </div>
      </section>
    </div>
  )
}
