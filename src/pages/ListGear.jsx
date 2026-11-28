import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, ArrowRight, BadgeCheck, Sparkles } from 'lucide-react'
import { categories } from '@data/catalog'
import Seo from '@components/Seo'

const benefits = [
  ['Get discovered', 'Customers browsing your category find you by area and item.'],
  ['Zero commission', 'You keep 100% of every rental. LankaRent never takes a cut.'],
  ['You stay in control', 'Set your own prices, deposit and availability. No forced bookings.'],
]

export default function ListGear() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    business: '',
    contact: '',
    phone: '',
    whatsapp: '',
    category: categories[0].id,
    area: '',
    website: '',
    items: '',
  })

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:rootashfaq@gmail.com?subject=${encodeURIComponent(`Provider listing: ${form.business}`)}&body=${encodeURIComponent(`Business: ${form.business}\nContact: ${form.contact}\nPhone: ${form.phone}\nWhatsApp: ${form.whatsapp}\nCategory: ${form.category}\nArea: ${form.area}\nWebsite: ${form.website}\nItems: ${form.items}`)}`
    setSubmitted(true)
  }

  return (
    <div className="pt-28 md:pt-32">
      <Seo title="List your gear" description="List your rental business or gear on LankaRent for free and get discovered by customers across Sri Lanka." path="/list-gear" />
      <section className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">Become a provider</span>
            <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">
              List your gear. <span className="text-gradient">Earn from it.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Join Sri Lanka's rental marketplace for free. Add your business and equipment, and
              let customers call you directly.
            </p>

            <div className="mt-9 space-y-3">
              {benefits.map(([t, d], i) => (
                <div key={t} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-[13px] font-bold text-ink">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-ink">{t}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-2xl border border-amber/30 bg-amber/10 p-5">
              <Sparkles size={18} className="mt-0.5 shrink-0 text-amber" />
              <p className="text-sm leading-relaxed text-ink-soft">
                <span className="font-semibold text-ink">Launch offer:</span> early providers get a
                free featured listing for the first three months.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-lift sm:p-8">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[440px] flex-col items-center justify-center text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-accent shadow-card">
                    <Check size={28} strokeWidth={2.6} />
                  </span>
                  <h3 className="display mt-5 text-3xl text-ink">You're on the list</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted">
                    Thanks, {form.business || 'there'}. We'll review your details and reach out on{' '}
                    {form.phone || 'your number'} to get your gear listed.
                  </p>
                  <div className="mt-6 flex gap-3">
                    <Link to="/browse" className="btn btn-outline">Browse gear</Link>
                    <button onClick={() => setSubmitted(false)} className="btn btn-brand">
                      Add another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={onSubmit}
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="display text-2xl text-ink">Provider details</h2>
                    <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-ink">
                      Free
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Business name *</span>
                      <input required value={form.business} onChange={update('business')} className="field" placeholder="e.g. Colombo Camera Rent" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Contact person *</span>
                      <input required value={form.contact} onChange={update('contact')} className="field" placeholder="Your name" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Phone *</span>
                      <input required value={form.phone} onChange={update('phone')} className="field" placeholder="07X XXX XXXX" inputMode="tel" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">WhatsApp</span>
                      <input value={form.whatsapp} onChange={update('whatsapp')} className="field" placeholder="07X XXX XXXX" inputMode="tel" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Main category *</span>
                      <select value={form.category} onChange={update('category')} className="field cursor-pointer">
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">City / area *</span>
                      <input required value={form.area} onChange={update('area')} className="field" placeholder="e.g. Colombo 05" />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Website / Facebook (optional)</span>
                    <input value={form.website} onChange={update('website')} className="field" placeholder="https://" />
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">What do you rent out? *</span>
                    <textarea
                      required
                      value={form.items}
                      onChange={update('items')}
                      rows={3}
                      className="field resize-none"
                      placeholder="e.g. Canon 5D Mark IV, 24-70mm lens, DJI gimbal…"
                    />
                  </label>

                  <button type="submit" className="btn btn-brand w-full">
                    Open email to list <ArrowRight size={16} />
                  </button>
                  <p className="text-center text-[11px] text-muted">This opens your email app with your details prefilled.</p>
                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted">
                    <BadgeCheck size={12} className="text-ink" /> No fees. No commissions. Cancel anytime.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}
