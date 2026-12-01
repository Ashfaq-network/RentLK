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
  const { pathname, hash, key } = useLocation()
  const lenis = useLenis()

  useEffect(() => {
    trackPage(pathname + hash)
  }, [pathname, hash])

  useEffect(() => {
    let cancelled = false
    let timer
    let frame
    let attempts = 0

    const scrollToTop = () => {
      if (lenis) lenis.scrollTo(0, { immediate: true })
      else window.scrollTo(0, 0)
    }

    const scrollToHash = () => {
      if (cancelled) return

      let id = hash.slice(1)
      try {
        id = decodeURIComponent(id)
      } catch {
        id = hash.slice(1)
      }

      const el = id ? document.getElementById(id) : null
      if (el) {
        frame = requestAnimationFrame(() => {
          if (cancelled) return
          if (lenis) {
            lenis.resize()
            lenis.scrollTo(el)
          } else {
            el.scrollIntoView({ behavior: 'smooth' })
          }
        })
        return
      }

      if (hash && attempts++ < 30) {
        timer = setTimeout(scrollToHash, 100)
        return
      }

      scrollToTop()
    }

    scrollToHash()

    return () => {
      cancelled = true
      if (timer) clearTimeout(timer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [key, pathname, hash, lenis])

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
