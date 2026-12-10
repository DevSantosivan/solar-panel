import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import ScrollProgress from './components/ScrollProgress'
import Preloader from './components/Preloader'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import About from './pages/About'
import Packages from './pages/Packages'
import PackageDetail from './pages/PackageDetail'
import Facilities from './pages/Facilities'
import Promotions from './pages/Promotions'
import Team from './pages/Team'
import Features from './pages/Features'
import Contact from './pages/Contact'
import Quote from './pages/Quote'
import NotFound from './pages/NotFound'
import { initLenis } from './lib/lenis'

export default function App() {
  const location = useLocation()

  /* Lenis smooth scroll: one instance for the app's lifetime. */
  useEffect(() => {
    initLenis()
  }, [])

  /* CSS-driven page enter transition, keyed by pathname. */
  const pageKey = location.pathname

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <ScrollProgress />
      <Navigation />
      <main key={pageKey} className="page-enter">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/packages/:code" element={<PackageDetail />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/promotions" element={<Promotions />} />
          <Route path="/team" element={<Team />} />
          <Route path="/features" element={<Features />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quote" element={<Quote />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
