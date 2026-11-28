import Seo from '@components/Seo'

export default function Terms() {
  return (
    <div className="pt-28 md:pt-32">
      <Seo title="Terms of Use" description="LankaRent terms of use." path="/terms" />
      <section className="container-x max-w-3xl pb-16">
        <span className="eyebrow">Legal</span>
        <h1 className="display mt-3 text-4xl text-ink sm:text-5xl">Terms of Use</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted">
          <p>LankaRent provides a directory of rental providers in Sri Lanka. We are not a party to rental agreements, payments, deposits, delivery, or disputes between users and providers.</p>
          <p><strong className="text-ink">Verify before renting.</strong> Users must confirm availability, pricing, identity, condition, and terms directly with providers before paying or renting.</p>
          <p><strong className="text-ink">Listing accuracy.</strong> We aim to keep listings accurate but cannot guarantee completeness or availability. Report incorrect information to <a href="mailto:rootashfaq@gmail.com" className="text-ink underline decoration-accent">rootashfaq@gmail.com</a>.</p>
          <p><strong className="text-ink">Provider submissions.</strong> By submitting a listing, you confirm you have authority to share the business information and that it is accurate.</p>
        </div>
      </section>
    </div>
  )
}
