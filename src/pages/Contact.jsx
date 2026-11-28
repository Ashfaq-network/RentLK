import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Phone, MapPin, Check, Send } from 'lucide-react'
import Seo from '@components/Seo'

const faqs = [
  {
    q: 'How do I rent an item?',
    a: 'Find the item you need, open its page and reveal the provider contact numbers. Call or WhatsApp them to confirm availability, price and pickup or delivery.',
  },
  {
    q: 'Does LankaRent take a payment or deposit?',
    a: 'No. We are a directory. All payments, deposits and rental terms are agreed directly between you and the provider.',
  },
  {
    q: 'Are the providers verified?',
    a: 'We highlight providers whose details we have confirmed. Always verify the business and inspect equipment before paying a deposit.',
  },
  {
    q: 'I own rental gear. How do I get listed?',
    a: 'Use the "List your gear" page to submit your business. Listing is free during launch and we will contact you to complete your profile.',
  },
]

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    window.location.href = `mailto:rootashfaq@gmail.com?subject=${encodeURIComponent(form.subject || 'LankaRent contact')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`
    setSent(true)
  }

  return (
    <div className="pt-28 md:pt-32">
      <Seo title="Contact LankaRent" description="Contact LankaRent for support, listing corrections, provider listings, or rental requests in Sri Lanka." path="/contact" />
      <section className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Get in touch</span>
          <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">Let's talk gear.</h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
            Questions, feedback, a listing to fix or an item you can't find? Send us a message and
            we'll get back to you.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <div className="space-y-3">
              {[
                { icon: Mail, label: 'Email', value: 'rootashfaq@gmail.com', href: 'mailto:rootashfaq@gmail.com' },
                { icon: Phone, label: 'Phone / WhatsApp', value: '+94 77 845 7655', href: 'tel:+94778457655' },
                { icon: MapPin, label: 'Based in', value: 'Colombo, Sri Lanka' },
              ].map((c) => (
                <div key={c.label} className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-ink">
                    <c.icon size={18} />
                  </span>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">{c.label}</div>
                    {c.href ? (
                      <a href={c.href} className="text-sm font-semibold text-ink hover:underline decoration-accent decoration-2 underline-offset-2">{c.value}</a>
                    ) : (
                      <div className="text-sm font-semibold text-ink">{c.value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h2 className="text-[11px] font-bold uppercase tracking-[0.14em] text-ink">Frequently asked</h2>
              <div className="mt-3 space-y-2">
                {faqs.map((f) => (
                  <details key={f.q} className="group rounded-xl border border-line bg-surface p-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink">
                      {f.q}
                      <span className="text-lg leading-none text-ink transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6 shadow-lift sm:p-8">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex min-h-[440px] flex-col items-center justify-center text-center"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-ink text-accent shadow-card">
                    <Check size={28} strokeWidth={2.6} />
                  </span>
                  <h3 className="display mt-5 text-3xl text-ink">Message sent</h3>
                  <p className="mt-2 max-w-sm text-sm text-muted">
                    Thanks {form.name || 'for reaching out'} — we'll reply to{' '}
                    {form.email || 'your email'} soon.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ name: '', email: '', subject: '', message: '' })
                    }}
                    className="btn btn-brand mt-6"
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={onSubmit}
                  className="space-y-4"
                >
                  <h2 className="display text-2xl text-ink">Send a message</h2>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Your name *</span>
                      <input required value={form.name} onChange={update('name')} className="field" placeholder="Name" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Email *</span>
                      <input required type="email" value={form.email} onChange={update('email')} className="field" placeholder="you@email.com" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Subject</span>
                    <input value={form.subject} onChange={update('subject')} className="field" placeholder="How can we help?" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">Message *</span>
                    <textarea required rows={5} value={form.message} onChange={update('message')} className="field resize-none" placeholder="Tell us what you need…" />
                  </label>
                  <button type="submit" className="btn btn-brand w-full">
                    Open email <Send size={16} />
                  </button>
                  <p className="text-center text-[11px] text-muted">This opens your email app with the message prefilled.</p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  )
}
