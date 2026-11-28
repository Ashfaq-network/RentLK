import { useEffect, lazy, Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import { trackPage } from '@lib/analytics'

import Navbar from '@components/Navbar'
import Footer from '@components/Footer'

const Home = lazy(() => import('@pages/Home'))
const Browse = lazy(() => import('@pages/Browse'))
const ItemDetail = lazy(() => import('@pages/ItemDetail'))
const Provider = lazy(() => import('@pages/Provider'))
const ListGear = lazy(() => import('@pages/ListGear'))
const About = lazy(() => import('@pages/About'))
const Contact = lazy(() => import('@pages/Contact'))
const NotFound = lazy(() => import('@pages/NotFound'))
const Privacy = lazy(() => import('@pages/Privacy'))
const Terms = lazy(() => import('@pages/Terms'))
const Faq = lazy(() => import('@pages/Faq'))
const ClaimListing = lazy(() => import('@pages/ClaimListing'))
const RentLanding = lazy(() => import('@pages/RentLanding'))

function ScrollManager() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    trackPage(pathname + hash)
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        setTimeout(() => {
          if (lenis) lenis.scrollTo(el, { offset: -80 })
          else el.scrollIntoView({ behavior: 'smooth' })
        }, 60)
        return
      }
    }
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])

  return null
}

function Layout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      <Router>
        <ScrollManager />
        <Layout>
          <Suspense fallback={<div className="container-x pt-32 text-sm text-muted">Loading…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/item/:slug" element={<ItemDetail />} />
              <Route path="/provider/:id" element={<Provider />} />
              <Route path="/list-gear" element={<ListGear />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              <Route path="/faq" element={<Faq />} />
              <Route path="/claim-listing" element={<ClaimListing />} />
              <Route path="/rent/:category" element={<RentLanding />} />
              <Route path="/rent/:category/:area" element={<RentLanding />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      </Router>
    </ReactLenis>
  )
}
