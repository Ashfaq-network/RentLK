import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { BadgeCheck, Check, Send } from 'lucide-react'
import Seo from '@components/Seo'
import { providers } from '@data/providers'

export default function ClaimListing() {
  const [params] = useSearchParams()
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    providerId: params.get('provider') || '',
    providerName: params.get('name') || '',
    requestType: 'update',
    name: '',
    email: '',
    phone: '',
    details: '',
  })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  useEffect(() => {
    const id = params.get('provider')
    if (id) {
      const p = providers.find((x) => x.id === id)
      if (p) setForm((f) => ({ ...f, providerId: p.id, providerName: p.name }))
    }
  }, [params])

  const onSubmit = (e) => {
    e.preventDefault()
    const subject = `LankaRent ${form.requestType} request: ${form.providerName || form.providerId || 'Provider'}`
    const body = [
      `Request type: ${form.requestType}`,
      `Provider: ${form.providerName}`,
      `Provider ID: ${form.providerId}`,
      `Claimant name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone}`,
      '',
      'Requested changes/details:',
      form.details,
    ].join('\n')
    window.location.href = `mailto:rootashfaq@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <div className="pt-28 md:pt-32">
      <Seo title="Claim or update a listing" description="Claim your rental business listing or submit corrections on LankaRent." path="/claim-listing" />
      <section className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">Provider control</span>
            <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">Claim or update your listing.</h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Own a rental business listed on LankaRent? Claim the profile or send corrections for
              phone numbers, hours, address, gear, or availability details.
            </p>
            <div className="mt-8 space-y-3">
              {[
                ['Claim a listing', 'Prove ownership and we’ll mark it as provider-managed.'],
                ['Update details', 'Fix phone, WhatsApp, hours, address, website, or gear.'],
                ['Remove listing', 'Request removal if the business is closed or listed incorrectly.'],
              ].map(([t, d], i) => (
                <div key={t} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 shadow-card">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-[13px] font-bold text-ink">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-[15px] font-bold text-ink">{t}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-muted">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-lift sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="done" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-accent shadow-card"><Check size={28} strokeWidth={2.6} /></span>
                  <h3 className="display mt-5 text-3xl text-ink">Request ready</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted">Your email app should open with the request details. Send it and we’ll review the listing.</p>
                  <button onClick={() => setSent(false)} className="btn btn-brand mt-6">Edit request</button>
                </motion.div>
              ) : (
                <motion.form key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} onSubmit={onSubmit} className="space-y-4">
                  <h2 className="display text-2xl text-ink">Listing request</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block sm:col-span-2">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Request type *</span>
                      <select value={form.requestType} onChange={update('requestType')} className="field cursor-pointer">
                        <option value="update">Update listing details</option>
                        <option value="claim">Claim this listing</option>
                        <option value="remove">Remove listing</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Provider name *</span>
                      <input required value={form.providerName} onChange={update('providerName')} className="field" placeholder="Business name" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Provider ID / URL</span>
                      <input value={form.providerId} onChange={update('providerId')} className="field" placeholder="provider id or page URL" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Your name *</span>
                      <input required value={form.name} onChange={update('name')} className="field" placeholder="Your name" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Phone / WhatsApp *</span>
                      <input required value={form.phone} onChange={update('phone')} className="field" placeholder="07X XXX XXXX" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Email *</span>
                    <input required type="email" value={form.email} onChange={update('email')} className="field" placeholder="you@email.com" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Changes / proof / details *</span>
                    <textarea required rows={5} value={form.details} onChange={update('details')} className="field resize-none" placeholder="What should be changed? Include correct phone, hours, address, website, gear, or ownership proof." />
                  </label>
                  <button type="submit" className="btn btn-brand w-full">Open email request <Send size={16} /></button>
                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted"><BadgeCheck size={12} className="text-ink" /> We review requests before publishing changes.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}
