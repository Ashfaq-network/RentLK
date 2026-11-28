import Seo from '@components/Seo'

export default function Privacy() {
  return (
    <div className="pt-28 md:pt-32">
      <Seo title="Privacy Policy" description="LankaRent privacy policy." path="/privacy" />
      <section className="container-x max-w-3xl pb-16">
        <span className="eyebrow">Legal</span>
        <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">Privacy Policy</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
          <p>LankaRent is a rental directory. We display provider details collected from public business listings and submissions. We do not process rental payments.</p>
          <p><strong className="text-ink">Information you submit.</strong> If you submit a contact or listing form, we receive the details you provide (name, email, phone, business details, message) to respond or review your listing.</p>
          <p><strong className="text-ink">Analytics.</strong> If enabled, we may use privacy-friendly analytics or Google Analytics to understand site usage.</p>
          <p><strong className="text-ink">Third-party links.</strong> Provider websites, phone numbers, and WhatsApp links are third-party services. Their policies apply when you use them.</p>
          <p><strong className="text-ink">Corrections.</strong> To update or remove a listing, email <a href="mailto:rootashfaq@gmail.com" className="text-ink underline decoration-accent">rootashfaq@gmail.com</a>.</p>
        </div>
      </section>
    </div>
  )
}
