import { useLayoutEffect, type RefObject } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion'

/**
 * Anima elementos com data-reveal dentro do container ao entrarem na tela.
 * data-reveal="lines" divide o texto em linhas mascaradas (para títulos).
 */
export function useReveal(ref: RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-reveal="title"]').forEach((el) => {
        const words = el.querySelectorAll<HTMLElement>('[data-word]')
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            ease: 'expo.out',
            stagger: 0.06,
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          },
        )
      })
      root.querySelectorAll<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            ease: 'power3.out',
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        )
      })
      root.querySelectorAll<HTMLElement>('[data-reveal="line"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0 },
          { scaleX: 1, transformOrigin: 'left', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } },
        )
      })
      root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 8)
        gsap.fromTo(
          el,
          { yPercent: -amount },
          { yPercent: amount, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })
      root.querySelectorAll<HTMLElement>('[data-zoom]').forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 1.18 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'center center', scrub: true } },
        )
      })
    }, root)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Título editorial com palavras mascaradas para revelação. */
export function Title({
  text,
  as: Tag = 'h2',
  className = '',
  italic = [],
}: {
  text: string
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  italic?: string[]
}) {
  const words = text.split(' ')
  return (
    <Tag className={`display ${className}`} data-reveal="title" aria-label={text}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom" aria-hidden="true">
          <span data-word className={`inline-block ${italic.includes(w.replace(/[.,]/g, '')) ? 'italic text-travertine' : ''}`}>
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        </span>
      ))}
    </Tag>
  )
}
