import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from './motion'

const SmoothCtx = createContext<Lenis | null>(null)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const ref = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const l = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 })
    ref.current = l
    setLenis(l)
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      l.destroy()
      ref.current = null
    }
  }, [])

  return <SmoothCtx.Provider value={lenis}>{children}</SmoothCtx.Provider>
}

export const useLenis = () => useContext(SmoothCtx)

/** Rola até um alvo (seletor, elemento ou posição) com ou sem Lenis. */
export function useScrollTo() {
  const lenis = useLenis()
  return (target: string | HTMLElement | number, offset = 0) => {
    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.4 })
      return
    }
    const reduce = prefersReducedMotion()
    if (typeof target === 'number') {
      window.scrollTo({ top: target + offset, behavior: reduce ? 'auto' : 'smooth' })
      return
    }
    const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + offset, behavior: reduce ? 'auto' : 'smooth' })
  }
}
