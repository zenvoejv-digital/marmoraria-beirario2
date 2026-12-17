import { useEffect } from 'react'
import { BrowserRouter, HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppFloat } from './components/WhatsAppFloat'
import { Home } from './pages/Home'
import { StonePage } from './pages/StonePage'
import { PrivacyPage } from './pages/PrivacyPage'
import { SmoothScroll, useLenis } from './lib/smooth'
import { ScrollTrigger } from './lib/motion'
import { localBusinessJsonLd } from './lib/seo'

function RouteEffects() {
  const { pathname, state } = useLocation()
  const lenis = useLenis()
  useEffect(() => {
    if ((state as { scrollTo?: string } | null)?.scrollTo) return
    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
    const t = setTimeout(() => ScrollTrigger.refresh(), 120)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname])
  return null
}

function Layout() {
  return (
    <>
      <a href="#conteudo" className="sr-only z-[100] bg-champagne px-4 py-2 text-onyx focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Pular para o conteúdo
      </a>
      <RouteEffects />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pedra/:slug" element={<StonePage />} />
          <Route path="/privacidade" element={<PrivacyPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}

// Build "preview" usa rotas por hash para funcionar em qualquer hospedagem estática.
const Router = import.meta.env.MODE === 'preview' ? HashRouter : BrowserRouter

export default function App() {
  useEffect(() => {
    const s = document.createElement('script')
    s.type = 'application/ld+json'
    s.text = localBusinessJsonLd()
    document.head.appendChild(s)
    return () => s.remove()
  }, [])
  return (
    <Router>
      <SmoothScroll>
        <Layout />
      </SmoothScroll>
    </Router>
  )
}
