import Seo from '@components/Seo'
import Reveal from '@components/Reveal'

const faqs = [
  ['How does LankaRent work?', 'Browse an item, compare providers, and contact them directly by call or WhatsApp. LankaRent does not take bookings or payments.'],
  ['Do I pay LankaRent?', 'No. You agree price, deposit, delivery, and return terms directly with the provider.'],
  ['Are providers verified?', 'Some providers are marked verified after public-source checks. Always confirm availability, identity, and condition before paying.'],
  ['How fresh is provider info?', 'Listings include a last-checked date where available. If you spot incorrect details, use the report link on the listing.'],
  ['Can I list my rental business?', 'Yes. Use the List Gear page and send your business details, items, and contact numbers.'],
]

export default function Faq() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <div className="pt-28 md:pt-32">
      <Seo title="FAQ" description="Common questions about renting gear and listing providers on LankaRent." path="/faq" jsonLd={jsonLd} />
      <section className="container-x pb-20">
        <Reveal>
          <span className="eyebrow">FAQ</span>
          <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">Common questions</h1>
        </Reveal>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.04}>
              <details className="rounded-2xl border border-line bg-surface p-5 shadow-card">
                <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink">{q}</summary>
                <p className="mt-3 text-sm leading-relaxed text-muted">{a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
