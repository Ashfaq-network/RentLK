export function initAnalytics() {
  const ga = import.meta.env.VITE_GA_ID
  const plausible = import.meta.env.VITE_PLAUSIBLE_DOMAIN
  if (ga && !document.querySelector(`script[data-ga="${ga}"]`)) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`
    s.dataset.ga = ga
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag() { window.dataLayer.push(arguments) }
    window.gtag('js', new Date())
    window.gtag('config', ga)
  }
  if (plausible && !document.querySelector(`script[data-domain="${plausible}"]`)) {
    const s = document.createElement('script')
    s.defer = true
    s.dataset.domain = plausible
    s.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(s)
  }
}

export function trackPage(path) {
  const ga = import.meta.env.VITE_GA_ID
  if (ga && window.gtag) window.gtag('config', ga, { page_path: path })
}

export function trackEvent(name, params = {}) {
  const ga = import.meta.env.VITE_GA_ID
  if (ga && window.gtag) window.gtag('event', name, params)
  if (window.plausible) window.plausible(name, { props: params })
}
