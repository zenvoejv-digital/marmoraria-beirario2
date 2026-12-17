import { useLayoutEffect, useRef } from 'react'
import { site } from '../config/site'
import { asset } from '../lib/asset'
import { gsap, prefersReducedMotion } from '../lib/motion'
import { useGoToSection } from './Header'
import { ArrowRight } from './Icons'

export function Hero() {
  const root = useRef<HTMLElement>(null)
  const go = useGoToSection()

  useLayoutEffect(() => {
    const el = root.current
    if (!el || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.25 })
      tl.fromTo('[data-hero-media]', { scale: 1.14, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.8, ease: 'power2.out' })
        .fromTo('[data-hero-line]', { scaleX: 0 }, { scaleX: 1, duration: 1.6, transformOrigin: 'left' }, 0.5)
        .fromTo('[data-hero-word]', { yPercent: 115 }, { yPercent: 0, duration: 1.7, stagger: 0.055 }, 0.6)
        .fromTo('[data-hero-fade]', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, stagger: 0.12 }, 1.2)
      gsap.to('[data-hero-media]', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('[data-hero-content]', {
        yPercent: -18,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom 20%', scrub: true },
      })
    }, el)
    return () => ctx.revert()
  }, [])

  const title = 'A natureza cria. Nós transformamos em arte.'
  const words = title.split(' ')

  return (
    <section ref={root} id="inicio" className="relative h-[100svh] min-h-[640px] overflow-hidden bg-onyx" aria-label="Apresentação">
      <div className="absolute inset-0 will-change-transform" data-hero-media>
        {site.hero.video ? (
          <video
            className="h-full w-full object-cover"
            src={asset(site.hero.video)}
            poster={asset(site.hero.poster)}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            src={asset(site.hero.image)}
            alt="Superfície de mármore com veios dourados sob luz natural"
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-onyx/70 via-onyx/35 to-onyx/90" />
      <div className="absolute inset-0 bg-gradient-to-r from-onyx/75 via-onyx/20 to-transparent" />
      <div className="grain absolute inset-0" />

      <div
        data-hero-content
        className="relative z-10 mx-auto flex h-full max-w-[1680px] flex-col justify-end px-6 pb-24 md:px-10 md:pb-28 xl:px-14"
      >
        <div className="max-w-[1100px]">
          <div className="mb-8 flex items-center gap-5" data-hero-fade>
            <span data-hero-line className="block h-px w-14 bg-champagne" />
            <span className="eyebrow text-ivory/70">Pedras ornamentais · Mármores · Quartzitos</span>
          </div>
          <h1 className="display text-[3.1rem] leading-[0.98] text-ivory sm:text-7xl lg:text-[6.4rem] xl:text-[7.2rem]" aria-label={title}>
            {words.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom" aria-hidden="true">
                <span data-hero-word className={`inline-block ${w === 'arte.' ? 'italic text-travertine' : ''}`}>
                  {w}
                  {i < words.length - 1 ? '\u00A0' : ''}
                </span>
                {i === 2 && <br className="hidden md:block" />}
              </span>
            ))}
          </h1>
          <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,460px)_auto] md:items-end md:justify-between">
            <div>
              <p data-hero-fade className="font-serif text-2xl font-light text-ivory md:text-[1.7rem]">
                Pedras extraordinárias para espaços que transcendem o convencional.
              </p>
              <p data-hero-fade className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-ivory/65">
                A singularidade da natureza encontra a precisão dos detalhes em projetos que expressam personalidade,
                sofisticação e autenticidade.
              </p>
            </div>
            <div data-hero-fade className="flex flex-wrap items-center gap-6">
              <button onClick={() => go('colecao')} className="btn-line">
                Explore nossa coleção <ArrowRight />
              </button>
              <button onClick={() => go('projetos')} className="link-quiet text-ivory/85">
                Conheça nossos projetos
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => go('escultura')}
        className="absolute bottom-8 right-6 z-10 hidden flex-col items-center gap-3 text-ivory/50 md:right-10 md:flex xl:right-14"
        aria-label="Rolar para o conteúdo"
      >
        <span className="text-[0.58rem] tracking-[0.4em] [writing-mode:vertical-rl]">ROLE</span>
        <span className="relative block h-14 w-px overflow-hidden bg-ivory/15">
          <span className="absolute inset-0 bg-champagne" style={{ animation: 'scroll-cue 2.4s cubic-bezier(.65,0,.35,1) infinite' }} />
        </span>
      </button>
    </section>
  )
}
