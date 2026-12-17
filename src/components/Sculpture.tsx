import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { stones } from '../data/stones'
import { stoneImage } from '../lib/asset'
import { canRun3D, gsap, prefersReducedMotion, ScrollTrigger } from '../lib/motion'
import type { SculptureApi } from './sculptureScene'
import { useGoToSection } from './Header'
import { ArrowRight } from './Icons'

const chapters = [
  {
    n: '01',
    k: 'Matéria',
    title: 'Cada chapa guarda milhões de anos de história.',
    text: 'Materiais escolhidos pela presença, pela textura e pela forma como dialogam com a arquitetura.',
  },
  {
    n: '02',
    k: 'Veios',
    title: 'Desenhos que nenhuma mão seria capaz de repetir.',
    text: 'Veios, cristais e tonalidades revelam a identidade irrepetível de cada bloco.',
  },
  {
    n: '03',
    k: 'Luz',
    title: 'A luz revela o que a pedra tem de mais nobre.',
    text: 'Polido, levigado ou escovado: cada acabamento transforma a percepção da superfície.',
  },
  {
    n: '04',
    k: 'Projeto',
    title: 'Do bloco ao detalhe, cada escolha é intencional.',
    text: 'Um atendimento atento à identidade de cada projeto, do primeiro esboço à instalação.',
  },
]

// até 8 chapas compõem a escultura; acabamentos foscos para pedras naturalmente porosas
const sculptureStones = stones.slice(0, 8)
const matteBy: Record<string, number> = { 'travertino-romano': 0.85, 'branco-parana': 0.35, 'quartzito-patagonia': 0.2 }

type Mode = 'webgl' | 'css' | 'static'

export function Sculpture() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const canvasHost = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const api = useRef<SculptureApi | null>(null)
  const [mode] = useState<Mode>(() => (prefersReducedMotion() ? 'static' : canRun3D() ? 'webgl' : 'css'))
  const [chapter, setChapter] = useState(0)
  const [facing, setFacing] = useState(0)
  const [ready, setReady] = useState(false)
  const go = useGoToSection()

  // cena WebGL (carregada sob demanda, three.js fica em um pacote separado)
  useEffect(() => {
    if (mode !== 'webgl' || !canvasHost.current) return
    let disposed = false
    let io: IntersectionObserver | null = null
    const mobile = window.matchMedia('(max-width: 767px)').matches
    import('./sculptureScene').then(({ createSculpture }) => {
      if (disposed || !canvasHost.current) return
      api.current = createSculpture(
        canvasHost.current,
        sculptureStones.map((s) => ({
          slug: s.slug,
          name: s.name,
          texture: stoneImage(s.slug, mobile ? 'sm' : 'md'),
          matte: matteBy[s.slug] ?? 0,
        })),
        { mobile, onFacing: setFacing, onReady: () => setReady(true) },
      )
      io = new IntersectionObserver(([e]) => api.current?.setActive(e.isIntersecting), { rootMargin: '100px' })
      if (section.current) io.observe(section.current)
      ScrollTrigger.refresh()
    })
    return () => {
      disposed = true
      io?.disconnect()
      api.current?.dispose()
      api.current = null
    }
  }, [mode])

  // rolagem: progresso da cena + capítulos sincronizados
  useLayoutEffect(() => {
    const el = section.current
    if (!el || mode === 'static') return
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>('[data-chapter]')
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (self) => {
            api.current?.setProgress(self.progress)
            const c = Math.min(chapters.length - 1, Math.floor(self.progress * chapters.length))
            setChapter((prev) => (prev === c ? prev : c))
          },
        },
      })
      items.forEach((item, i) => {
        const words = item.querySelectorAll('[data-cw]')
        const fades = item.querySelectorAll('[data-cf]')
        tl.set(item, { autoAlpha: 1 }, i)
        tl.fromTo(words, { yPercent: 105 }, { yPercent: 0, duration: 0.32, stagger: 0.015, ease: 'power3.out' }, i + 0.02)
        tl.fromTo(fades, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.05 }, i + 0.12)
        if (i < items.length - 1) {
          tl.to(words, { yPercent: -105, duration: 0.25, stagger: 0.01, ease: 'power2.in' }, i + 0.78)
          tl.to(fades, { opacity: 0, y: -12, duration: 0.2 }, i + 0.78)
          tl.set(item, { autoAlpha: 0 }, i + 1)
        } else tl.to({}, { duration: 0.6 }, i + 0.4)
      })
      // alternativa leve: anel em CSS 3D girando com a rolagem
      if (mode === 'css' && ringRef.current) {
        gsap.fromTo(
          ringRef.current,
          { rotateY: 0, y: '6vh' },
          { rotateY: -315, y: '-6vh', ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 1 } },
        )
      }
      // a composição surge ao entrar e se despede ao sair
      gsap.fromTo(stage.current, { opacity: 0.0 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 10%', scrub: true } })
    }, el)
    return () => ctx.revert()
  }, [mode])

  if (mode === 'static') {
    return (
      <section id="escultura" className="relative bg-onyx px-6 py-28 md:px-10 xl:px-14" aria-label="A matéria">
        <div className="mx-auto grid max-w-[1680px] gap-16 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-3">
            {sculptureStones.slice(0, 4).map((s) => (
              <img key={s.slug} src={stoneImage(s.slug, 'sm')} alt={s.name} className="aspect-[1.7] w-full object-cover" loading="lazy" />
            ))}
          </div>
          <div className="space-y-14">
            {chapters.map((c) => (
              <div key={c.n}>
                <p className="eyebrow text-champagne">
                  {c.n} — {c.k}
                </p>
                <h2 className="display mt-4 text-4xl text-ivory md:text-5xl">{c.title}</h2>
                <p className="mt-4 max-w-md text-ivory/60">{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  const facingStone = sculptureStones[facing] ?? sculptureStones[0]

  return (
    <section ref={section} id="escultura" className="relative bg-onyx" style={{ height: '420vh' }} aria-label="A matéria — escultura de chapas">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* atmosfera */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_68%_50%,rgba(181,163,139,0.13),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-onyx to-transparent" />

        <div ref={stage} className="absolute inset-0">
          {mode === 'webgl' ? (
            <div
              ref={canvasHost}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ${ready ? 'opacity-100' : 'opacity-0'}`}
              aria-hidden="true"
            />
          ) : (
            <div className="absolute inset-0 flex items-start justify-center pt-[16vh] md:items-center md:justify-end md:pr-[17vw] md:pt-0" aria-hidden="true">
              <div className="[perspective:1600px]">
                <div ref={ringRef} className="relative h-[26vw] max-h-[170px] w-[44vw] max-w-[290px] [transform-style:preserve-3d] md:h-[13vw] md:w-[22vw]">
                  {sculptureStones.map((s, i) => {
                    const a = (360 / sculptureStones.length) * i
                    return (
                      <img
                        key={s.slug}
                        src={stoneImage(s.slug, 'sm')}
                        alt=""
                        className="absolute inset-0 h-full w-full object-cover shadow-[0_30px_60px_rgba(0,0,0,0.45)] [backface-visibility:visible]"
                        style={{ transform: `rotateY(${a}deg) translateZ(clamp(110px, 18vw, 300px)) translateY(${(i - 3.5) * 14}px)` }}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* capítulos */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1680px] items-end px-6 pb-[12vh] md:items-center md:px-10 md:pb-0 xl:px-14">
          <div className="relative h-[44vh] w-full max-w-[560px] md:h-[52vh]">
            {chapters.map((c) => (
              <article key={c.n} data-chapter className="invisible absolute inset-x-0 bottom-0 md:bottom-auto md:top-0">
                <p data-cf className="eyebrow flex items-center gap-4 text-champagne">
                  <span>{c.n}</span>
                  <span className="h-px w-10 bg-champagne/60" />
                  <span className="text-ivory/60">{c.k}</span>
                </p>
                <h2 className="display mt-6 text-[2.5rem] text-ivory sm:text-5xl lg:text-[4.2rem]" aria-label={c.title}>
                  {c.title.split(' ').map((w, i, arr) => (
                    <span key={i} className="inline-block overflow-hidden pb-[0.1em] align-bottom" aria-hidden="true">
                      <span data-cw className="inline-block">
                        {w}
                        {i < arr.length - 1 ? '\u00A0' : ''}
                      </span>
                    </span>
                  ))}
                </h2>
                <p data-cf className="mt-6 max-w-sm text-[0.95rem] leading-relaxed text-ivory/60">
                  {c.text}
                </p>
                {c.n === '04' && (
                  <button data-cf onClick={() => go('colecao')} className="btn-line mt-9">
                    Explore a coleção <ArrowRight />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        {/* indicadores */}
        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-end gap-5 md:right-10 md:flex xl:right-14">
          {chapters.map((c, i) => (
            <div key={c.n} className="flex items-center gap-3">
              <span className={`text-[0.6rem] tracking-[0.3em] transition-colors duration-700 ${i === chapter ? 'text-ivory' : 'text-ivory/30'}`}>{c.k.toUpperCase()}</span>
              <span className={`block h-px transition-all duration-700 ${i === chapter ? 'w-10 bg-champagne' : 'w-4 bg-ivory/25'}`} />
            </div>
          ))}
        </div>
        {mode === 'webgl' && (
          <div className="absolute bottom-28 right-6 z-10 hidden text-right md:right-10 md:block xl:right-14" aria-live="polite">
            <p className="text-[0.6rem] tracking-[0.3em] text-ivory/40">EM DESTAQUE</p>
            <p key={facingStone.slug} className="mt-2 font-serif text-2xl italic text-travertine" style={{ animation: 'none' }}>
              {facingStone.name}
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
