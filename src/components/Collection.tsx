import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { categoryLabels, stones, type CategoryId } from '../data/stones'
import { stoneImage } from '../lib/asset'
import { gsap, prefersReducedMotion, ScrollTrigger, useMediaQuery } from '../lib/motion'
import { useScrollTo } from '../lib/smooth'
import { whatsappLink } from '../lib/whatsapp'
import { ArrowLeft, ArrowRight } from './Icons'
import { Title, useReveal } from './Reveal'

type Filter = 'todos' | CategoryId

export function Collection() {
  const root = useRef<HTMLElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stRef = useRef<ScrollTrigger | null>(null)
  const [filter, setFilter] = useState<Filter>('todos')
  const [index, setIndex] = useState(0)
  const [inView, setInView] = useState(false)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const pinned = desktop && !prefersReducedMotion()
  const scrollTo = useScrollTo()
  useReveal(root)

  // filtros: só categorias habilitadas em site.ts e com pedras cadastradas
  const filters = useMemo(() => {
    const present = new Set(stones.map((s) => s.category))
    const list = (Object.keys(categoryLabels) as CategoryId[]).map((id) => ({
      id,
      label: categoryLabels[id],
      enabled: site.categories[id] && present.has(id),
    }))
    return [{ id: 'todos' as Filter, label: 'Todos os materiais', enabled: true }, ...list]
  }, [])

  const items = useMemo(() => (filter === 'todos' ? stones : stones.filter((s) => s.category === filter)), [filter])
  const total = items.length

  // rolagem horizontal fixada (desktop)
  useLayoutEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!pin || !track) return
    setIndex(0)
    if (!pinned) {
      track.style.transform = ''
      return
    }
    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth)
      if (distance() <= 0) return
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const i = Math.round(self.progress * (total - 1))
            setIndex((prev) => (prev === i ? prev : i))
          },
        },
      })
      stRef.current = tween.scrollTrigger ?? null
      // leve deslocamento interno das imagens, como se a luz percorresse as chapas
      track.querySelectorAll<HTMLElement>('[data-slab-img]').forEach((img) => {
        gsap.fromTo(
          img,
          { xPercent: -3.5 },
          {
            xPercent: 3.5,
            ease: 'none',
            scrollTrigger: {
              trigger: img.parentElement,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          },
        )
      })
    }, pin)
    ScrollTrigger.refresh()
    return () => {
      stRef.current = null
      ctx.revert()
    }
  }, [pinned, filter, total])

  // progresso no modo de toque (scroll nativo)
  useEffect(() => {
    const track = trackRef.current
    if (pinned || !track) return
    const on = () => {
      const cards = Array.from(track.children) as HTMLElement[]
      const center = track.scrollLeft + track.clientWidth / 2
      let best = 0
      cards.forEach((c, i) => {
        if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - center) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center)) best = i
      })
      setIndex(best)
    }
    track.addEventListener('scroll', on, { passive: true })
    return () => track.removeEventListener('scroll', on)
  }, [pinned, filter])

  const goTo = (i: number) => {
    const next = Math.max(0, Math.min(total - 1, i))
    const track = trackRef.current
    if (!track) return
    if (pinned && stRef.current) {
      const st = stRef.current
      scrollTo(st.start + (st.end - st.start) * (total > 1 ? next / (total - 1) : 0))
    } else {
      const card = track.children[next] as HTMLElement | undefined
      if (card) track.scrollTo({ left: card.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    }
  }

  // teclado: setas quando a coleção está na tela
  useEffect(() => {
    const el = pinRef.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.intersectionRatio > 0.5), { threshold: [0, 0.5, 1] })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  useEffect(() => {
    if (!inView) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        goTo(index + 1)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        goTo(index - 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const changeFilter = (f: Filter) => {
    if (f === filter) return
    setFilter(f)
    if (pinned && root.current) {
      const top = pinRef.current?.getBoundingClientRect().top ?? 0
      if (top < 0) scrollTo('#colecao-galeria')
    } else trackRef.current?.scrollTo({ left: 0 })
  }

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section ref={root} id="colecao" className="relative bg-onyx text-ivory" aria-labelledby="colecao-titulo">
      <div className="mx-auto max-w-[1680px] px-6 pb-14 pt-28 md:px-10 md:pt-40 xl:px-14">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-8 flex items-center gap-4 text-champagne" data-reveal="fade">
              <span className="h-px w-10 bg-champagne" /> Coleção de pedras
            </p>
            <div id="colecao-titulo">
              <Title text="A natureza em sua forma mais extraordinária." className="text-[2.7rem] sm:text-6xl xl:text-[5.4rem]" italic={['extraordinária']} />
            </div>
          </div>
          <p className="max-w-md text-[1.02rem] leading-relaxed text-ivory/60 lg:justify-self-end" data-reveal="fade">
            Cada veio, cada textura e cada tonalidade revelam uma identidade impossível de reproduzir.
          </p>
        </div>
      </div>

      <div ref={pinRef} id="colecao-galeria" className="relative flex flex-col overflow-hidden lg:h-[100svh]">
        {/* barra de controle */}
        <div className="mx-auto w-full max-w-[1680px] px-6 pt-4 md:px-10 lg:pt-28 xl:px-14">
          <div className="flex flex-col gap-6 border-t border-ivory/10 pt-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar -mx-6 flex gap-7 overflow-x-auto px-6 md:mx-0 md:px-0" role="tablist" aria-label="Filtrar por categoria">
              {filters.map((f) => (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={filter === f.id}
                  disabled={!f.enabled}
                  onClick={() => changeFilter(f.id)}
                  title={f.enabled ? undefined : 'Categoria ainda sem materiais cadastrados'}
                  className={`relative shrink-0 whitespace-nowrap pb-2 text-[0.66rem] font-medium uppercase tracking-[0.22em] transition-colors duration-500 disabled:cursor-not-allowed disabled:text-ivory/20 ${
                    filter === f.id ? 'text-ivory' : 'text-ivory/50 hover:text-ivory/85'
                  }`}
                >
                  {f.label}
                  <span className={`absolute bottom-0 left-0 h-px bg-champagne transition-all duration-700 ${filter === f.id ? 'w-full' : 'w-0'}`} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4" aria-live="polite">
                <span className="font-serif text-xl tabular-nums">{pad(index + 1)}</span>
                <span className="relative block h-px w-24 bg-ivory/15 md:w-36">
                  <span
                    className="absolute inset-y-0 left-0 bg-champagne transition-[width] duration-500"
                    style={{ width: `${total > 1 ? ((index + 1) / total) * 100 : 100}%` }}
                  />
                </span>
                <span className="font-serif text-xl tabular-nums text-ivory/40">{pad(total)}</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                  className="flex h-11 w-11 items-center justify-center border border-ivory/15 transition-colors hover:border-champagne disabled:opacity-30"
                  aria-label="Pedra anterior"
                >
                  <ArrowLeft />
                </button>
                <button
                  onClick={() => goTo(index + 1)}
                  disabled={index >= total - 1}
                  className="flex h-11 w-11 items-center justify-center border border-ivory/15 transition-colors hover:border-champagne disabled:opacity-30"
                  aria-label="Próxima pedra"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* trilho */}
        <div
          ref={trackRef}
          className={`flex flex-1 items-center gap-6 py-10 will-change-transform md:gap-10 lg:gap-[6vw] lg:py-0 lg:pl-14 lg:pr-[10vw] ${
            pinned ? '' : 'no-scrollbar snap-x snap-mandatory scroll-px-6 overflow-x-auto px-6 md:scroll-px-10 md:px-10'
          }`}
          role="region"
          aria-roledescription="carrossel"
          aria-label="Coleção de pedras"
        >
          {items.map((s, i) => (
            <article
              key={s.slug}
              className="flex w-[86vw] shrink-0 snap-start flex-col gap-7 sm:w-[70vw] lg:w-auto lg:flex-row lg:items-end lg:gap-10"
              aria-label={`${i + 1} de ${total}: ${s.name}`}
            >
              <Link
                to={`/pedra/${s.slug}`}
                className="group relative block aspect-[1.71] w-full overflow-hidden bg-graphite lg:h-[56svh] lg:w-auto"
                aria-label={`Conhecer ${s.name}`}
              >
                <img
                  data-slab-img
                  src={stoneImage(s.slug, 'md')}
                  alt={`Chapa de ${s.name}`}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="absolute inset-0 h-full w-full scale-110 object-cover transition-[scale] duration-[1800ms] ease-[var(--ease-lux)] group-hover:scale-[1.15]"
                />
                <span className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10" />
                <span className="absolute left-5 top-5 font-serif text-sm tracking-[0.2em] text-white/80 mix-blend-difference">{pad(i + 1)}</span>
                {s.demo && (
                  <span className="absolute bottom-4 right-4 bg-onyx/55 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.22em] text-ivory/80 backdrop-blur">
                    Exemplo demonstrativo
                  </span>
                )}
              </Link>
              <div className="w-full lg:w-[300px] lg:pb-2">
                <p className="eyebrow text-champagne">{categoryLabels[s.category]}</p>
                <h3 className="display mt-3 text-4xl lg:text-5xl">{s.name}</h3>
                <p className="mt-3 text-sm text-ivory/55">{s.tone}</p>
                <div className="hairline my-6" />
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="label">Características</dt>
                    <dd className="mt-1.5 leading-relaxed text-ivory/80">{s.characteristics.join(' · ')}</dd>
                  </div>
                  <div>
                    <dt className="label">Aplicações recomendadas</dt>
                    <dd className="mt-1.5 leading-relaxed text-ivory/80">{s.applications.slice(0, 3).join(' · ')}</dd>
                  </div>
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                  <Link to={`/pedra/${s.slug}`} className="link-quiet text-ivory">
                    Conhecer o material <ArrowRight />
                  </Link>
                  <a
                    href={whatsappLink(`Olá! Gostaria de consultar a disponibilidade do ${s.name}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-quiet text-ivory/55 hover:text-ivory"
                  >
                    Consultar disponibilidade
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mx-auto w-full max-w-[1680px] px-6 pb-8 text-[0.7rem] leading-relaxed text-ivory/35 md:px-10 lg:absolute lg:inset-x-0 lg:bottom-0 xl:px-14">
          Materiais e imagens apresentados como exemplos demonstrativos. A disponibilidade varia conforme o lote — consulte nossa equipe.
        </p>
      </div>
    </section>
  )
}
