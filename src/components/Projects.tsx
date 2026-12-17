import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import { asset } from '../lib/asset'
import { useLenis } from '../lib/smooth'
import { ArrowLeft, ArrowRight, Close, Plus } from './Icons'
import { Title, useReveal } from './Reveal'

// composição editorial assimétrica (desktop); no celular, uma coluna
const layout = [
  'md:col-span-8',
  'md:col-span-4 md:mt-40',
  'md:col-span-5 md:col-start-2',
  'md:col-span-4 md:col-start-8 md:-mt-24',
  'md:col-span-7',
  'md:col-span-5 md:mt-32',
]
const ratios: Record<string, string> = { wide: 'aspect-[16/10]', tall: 'aspect-[4/5]', regular: 'aspect-[16/11]' }

export function Projects() {
  const root = useRef<HTMLElement>(null)
  const [open, setOpen] = useState<number | null>(null)
  useReveal(root)

  return (
    <section ref={root} id="projetos" className="relative bg-ivory text-onyx" aria-labelledby="projetos-titulo">
      <div className="mx-auto max-w-[1680px] px-6 py-28 md:px-10 md:py-40 xl:px-14">
        <div className="mb-16 grid gap-10 md:mb-24 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow mb-8 flex items-center gap-4 text-champagne" data-reveal="fade">
              <span className="h-px w-10 bg-champagne" /> Projetos
            </p>
            <div id="projetos-titulo">
              <Title text="Espaços que traduzem o extraordinário." className="text-[2.7rem] sm:text-6xl xl:text-[5.4rem]" italic={['extraordinário']} />
            </div>
          </div>
          <p className="max-w-md text-[1.02rem] leading-relaxed text-onyx/65 lg:justify-self-end" data-reveal="fade">
            Aplicações que mostram como a pedra natural define a atmosfera de cozinhas, banheiros, áreas sociais, fachadas e
            ambientes corporativos.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-x-6 gap-y-14 md:grid-cols-12 md:gap-x-8 md:gap-y-24">
          {projects.map((p, i) => (
            <figure key={p.id} className={layout[i % layout.length]} data-reveal="fade">
              <button
                onClick={() => setOpen(i)}
                className={`group relative block w-full overflow-hidden bg-graphite text-left ${ratios[p.size]}`}
                aria-label={`Ver detalhes: ${p.category}`}
              >
                <img
                  data-zoom
                  src={asset(p.image)}
                  alt={`${p.title} em ${p.material}`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover transition-[filter] duration-700 group-hover:brightness-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-onyx/50 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center border border-ivory/40 text-ivory opacity-0 transition-all duration-700 group-hover:opacity-100">
                  <Plus />
                </span>
                {p.illustrative && (
                  <span className="absolute left-4 top-4 bg-onyx/50 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.22em] text-ivory/85 backdrop-blur">
                    Referência de aplicação
                  </span>
                )}
              </button>
              <figcaption className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <div>
                  <p className="eyebrow text-onyx/45">{p.category}</p>
                  <h3 className="display mt-2 text-3xl">{p.title}</h3>
                </div>
                <span className="shrink-0 font-serif text-base italic text-onyx/55 sm:text-right">{p.material}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-16 max-w-2xl text-[0.72rem] leading-relaxed text-onyx/45">
          As imagens desta seção são referências conceituais de aplicação, criadas para ilustrar possibilidades de uso dos
          materiais. Não representam obras executadas pela empresa.
        </p>
      </div>
      {open !== null && <ProjectViewer index={open} onClose={() => setOpen(null)} onIndex={setOpen} />}
    </section>
  )
}

function ProjectViewer({ index, onClose, onIndex }: { index: number; onClose: () => void; onIndex: (i: number) => void }) {
  const p = projects[index]
  const lenis = useLenis()
  const closeRef = useRef<HTMLButtonElement>(null)
  const [shown, setShown] = useState(false)
  const n = projects.length
  const prev = useCallback(() => onIndex((index - 1 + n) % n), [index, n, onIndex])
  const next = useCallback(() => onIndex((index + 1) % n), [index, n, onIndex])

  useEffect(() => {
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    requestAnimationFrame(() => setShown(true))
    return () => {
      lenis?.start()
      document.body.style.overflow = ''
      prevFocus?.focus()
    }
  }, [lenis])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [next, prev, onClose])

  // gestos de toque
  const touch = useRef<number | null>(null)

  return (
    <div
      className={`fixed inset-0 z-[70] flex flex-col bg-onyx text-ivory transition-opacity duration-700 ${shown ? 'opacity-100' : 'opacity-0'}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${p.category}: ${p.title}`}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return
        const dx = e.changedTouches[0].clientX - touch.current
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
        touch.current = null
      }}
    >
      <div className="flex items-center justify-between px-6 py-6 md:px-10">
        <span className="font-serif text-lg tabular-nums text-ivory/60">
          {String(index + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
        </span>
        <button ref={closeRef} onClick={onClose} className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.25em]" aria-label="Fechar">
          Fechar <Close />
        </button>
      </div>
      <div className="grid flex-1 gap-8 overflow-y-auto px-6 pb-8 md:px-10 lg:grid-cols-[1fr_380px] lg:gap-14 lg:overflow-hidden">
        <div className="relative min-h-[45vh] overflow-hidden bg-graphite">
          <img key={p.id} src={asset(p.image)} alt={`${p.title} em ${p.material}`} className="absolute inset-0 h-full w-full object-cover" style={{ animation: 'slow-zoom 6s cubic-bezier(.22,1,.36,1) both' }} />
        </div>
        <div key={p.id + '-t'} className="flex flex-col justify-between gap-10 lg:py-6">
          <div>
            <p className="eyebrow text-champagne">{p.category}</p>
            <h3 className="display mt-4 text-5xl">{p.title}</h3>
            <p className="mt-6 leading-relaxed text-ivory/65">{p.description}</p>
            <dl className="mt-10 space-y-4 border-t border-ivory/10 pt-6 text-sm">
              <div className="flex justify-between gap-6">
                <dt className="label">Material</dt>
                <dd className="text-right">{p.material}</dd>
              </div>
              {p.illustrative && (
                <div className="flex justify-between gap-6">
                  <dt className="label">Imagem</dt>
                  <dd className="text-right text-ivory/60">Referência conceitual de aplicação</dd>
                </div>
              )}
            </dl>
            {p.stoneSlug && (
              <Link to={`/pedra/${p.stoneSlug}`} onClick={onClose} className="btn-line mt-10">
                Conhecer o material <ArrowRight />
              </Link>
            )}
          </div>
          <div className="flex gap-2">
            <button onClick={prev} className="flex h-12 w-12 items-center justify-center border border-ivory/15 hover:border-champagne" aria-label="Projeto anterior">
              <ArrowLeft />
            </button>
            <button onClick={next} className="flex h-12 w-12 items-center justify-center border border-ivory/15 hover:border-champagne" aria-label="Próximo projeto">
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
