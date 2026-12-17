import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { categoryLabels, finishInfo, getStone, stones, type Finish } from '../data/stones'
import { asset, stoneImage } from '../lib/asset'
import { useSeo } from '../lib/seo'
import { whatsappLink } from '../lib/whatsapp'
import { useGoToSection } from '../components/Header'
import { ArrowLeft, ArrowRight, Plus, WhatsApp } from '../components/Icons'
import { Title, useReveal } from '../components/Reveal'

const noise =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
const brushed =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='60'><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='0.004 0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0'/></filter><rect width='100%' height='100%' filter='url(%23b)'/></svg>\")"

/** Simulação visual aproximada de cada acabamento (filtros + camadas). */
const finishLook: Record<Finish, { filter: string; overlay?: CSSProperties }> = {
  polido: {
    filter: 'contrast(1.07) saturate(1.06)',
    overlay: { background: 'linear-gradient(115deg, transparent 30%, rgba(255,255,255,.16) 45%, transparent 58%)', mixBlendMode: 'screen' },
  },
  levigado: { filter: 'contrast(.92) saturate(.88) brightness(1.03)' },
  escovado: { filter: 'contrast(.88) saturate(.82) brightness(1.02)', overlay: { backgroundImage: brushed, opacity: 0.28, mixBlendMode: 'soft-light' } },
  apicoado: { filter: 'contrast(.8) saturate(.7) brightness(1.06)', overlay: { backgroundImage: noise, opacity: 0.5, mixBlendMode: 'soft-light' } },
  flameado: { filter: 'contrast(.78) saturate(.65) brightness(1.08)', overlay: { backgroundImage: noise, opacity: 0.6, mixBlendMode: 'overlay' } },
  estucado: { filter: 'contrast(.95) saturate(.95)' },
}

export function StonePage() {
  const { slug = '' } = useParams()
  const stone = getStone(slug)
  const root = useRef<HTMLDivElement>(null)
  const [finish, setFinish] = useState<Finish | null>(null)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState({ x: 50, y: 50 })
  const go = useGoToSection()
  useSeo({
    title: stone ? `${stone.name} — ${categoryLabels[stone.category]}` : 'Material',
    description: stone ? `${stone.name}: ${stone.description}` : undefined,
    path: `/pedra/${slug}`,
  })
  useReveal(root, [slug])

  if (!stone) return <Navigate to="/" replace />

  const active: Finish = finish && stone.finishes.includes(finish) ? finish : stone.finishes[0]
  const look = finishLook[active]
  const idx = stones.findIndex((s) => s.slug === stone.slug)
  const prev = stones[(idx - 1 + stones.length) % stones.length]
  const next = stones[(idx + 1) % stones.length]
  const similar = stone.similar.map(getStone).filter(Boolean) as typeof stones
  const consult = whatsappLink(
    `Olá! Tenho interesse no ${stone.name} com acabamento ${finishInfo[active].label.toLowerCase()}. Gostaria de uma consulta personalizada.`,
  )

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!zoom) return
    const r = e.currentTarget.getBoundingClientRect()
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  return (
    <div ref={root} key={stone.slug} className="bg-onyx text-ivory">
      {/* visualização da chapa */}
      <section className="relative pt-[76px]" aria-label={`Chapa de ${stone.name}`}>
        <div
          className={`relative h-[62svh] overflow-hidden bg-graphite md:h-[72svh] ${zoom ? 'cursor-zoom-out touch-none' : 'cursor-zoom-in'}`}
          onPointerMove={onMove}
          onPointerDown={onMove}
          onClick={() => setZoom((z) => !z)}
          role="button"
          tabIndex={0}
          aria-pressed={zoom}
          aria-label={zoom ? 'Reduzir zoom' : 'Ampliar para ver os veios'}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setZoom((z) => !z))}
        >
          <img
            src={stoneImage(stone.slug, zoom ? 'xl' : 'md')}
            srcSet={zoom ? undefined : `${stoneImage(stone.slug, 'md')} 1300w, ${stoneImage(stone.slug, 'xl')} 2600w`}
            sizes="100vw"
            alt={`Chapa de ${stone.name}, acabamento ${finishInfo[active].label}`}
            className="absolute inset-0 h-full w-full object-cover transition-[transform,filter] duration-[900ms] ease-[var(--ease-lux)]"
            style={{ filter: look.filter, transform: zoom ? 'scale(2.6)' : 'scale(1)', transformOrigin: `${origin.x}% ${origin.y}%` }}
          />
          {look.overlay && <div className="pointer-events-none absolute inset-0 transition-opacity duration-700" style={look.overlay} />}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-onyx/85 to-transparent" />
          <div className="pointer-events-none absolute left-6 top-6 flex items-center gap-3 bg-onyx/55 py-1.5 pl-1.5 pr-4 text-[0.6rem] uppercase tracking-[0.25em] text-ivory/90 backdrop-blur md:left-10 xl:left-14">
            <span className="flex h-7 w-7 items-center justify-center border border-ivory/30"><Plus /></span>
            {zoom ? 'Mova para explorar · toque para sair' : 'Toque para ampliar os veios'}
          </div>
          {stone.demo && (
            <span className="pointer-events-none absolute right-6 top-6 bg-onyx/55 px-3 py-1.5 text-[0.55rem] uppercase tracking-[0.22em] text-ivory/80 backdrop-blur md:right-10 xl:right-14">
              Exemplo demonstrativo · imagem ilustrativa
            </span>
          )}
        </div>

        {/* seletor de acabamento — como na configuração de um automóvel */}
        <div className="relative z-10 mx-auto -mt-28 max-w-[1680px] px-6 md:-mt-36 md:px-10 xl:px-14">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Link to="/" state={{ scrollTo: 'colecao' }} className="link-quiet mb-6 text-ivory/60 hover:text-ivory">
                <ArrowLeft /> Coleção
              </Link>
              <p className="eyebrow text-champagne">{categoryLabels[stone.category]}</p>
              <h1 className="display mt-3 text-6xl md:text-8xl">{stone.name}</h1>
            </div>
            <div>
              <p className="label mb-4">Acabamento · simulação visual</p>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Acabamento">
                {stone.finishes.map((f) => (
                  <button
                    key={f}
                    role="radio"
                    aria-checked={active === f}
                    onClick={() => setFinish(f)}
                    className={`group flex items-center gap-3 border px-4 py-3 text-[0.68rem] uppercase tracking-[0.2em] backdrop-blur transition-all duration-500 ${
                      active === f ? 'border-champagne bg-onyx/70 text-ivory' : 'border-ivory/15 bg-onyx/40 text-ivory/60 hover:border-ivory/40'
                    }`}
                  >
                    <span
                      className="h-5 w-5 rounded-full border border-ivory/30 bg-cover"
                      style={{ backgroundImage: `url(${stoneImage(stone.slug, 'sm')})`, filter: finishLook[f].filter }}
                    />
                    {finishInfo[f].label}
                  </button>
                ))}
              </div>
              <p className="mt-3 max-w-sm text-xs text-ivory/50">{finishInfo[active].text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* apresentação e ficha */}
      <section className="mx-auto max-w-[1680px] px-6 py-24 md:px-10 md:py-32 xl:px-14">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Title text={stone.headline} className="text-4xl md:text-6xl" />
            <p className="mt-8 max-w-xl text-[1.05rem] leading-relaxed text-ivory/65" data-reveal="fade">{stone.description}</p>
            <ul className="mt-10 space-y-3" data-reveal="fade">
              {stone.characteristics.map((c) => (
                <li key={c} className="flex items-center gap-4 text-sm text-ivory/80">
                  <span className="h-px w-6 bg-champagne" /> {c}
                </li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap items-center gap-6" data-reveal="fade">
              <a href={consult} target="_blank" rel="noopener noreferrer" className="btn-line">
                <WhatsApp /> Consulta personalizada
              </a>
              <button onClick={() => go('contato')} className="link-quiet text-ivory/70 hover:text-ivory">
                Solicitar atendimento exclusivo
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="border-t border-ivory/10" data-reveal="fade">
              <Row label="Tonalidade" value={stone.tone} />
              {stone.technical.map((t) => (
                <Row key={t.label} label={t.label} value={t.value} />
              ))}
              <Row label="Acabamentos" value={stone.finishes.map((f) => finishInfo[f].label).join(' · ')} />
              <Row label="Aplicações recomendadas" value={stone.applications.join(' · ')} />
            </div>
            <p className="mt-5 text-[0.7rem] leading-relaxed text-ivory/40">
              Informações de referência para este tipo de material. Características variam conforme o lote — confirme a
              ficha técnica e a disponibilidade com nossa equipe.
            </p>
          </div>
        </div>
      </section>

      {/* aplicações */}
      <section className="mx-auto max-w-[1680px] px-6 pb-24 md:px-10 md:pb-32 xl:px-14" aria-label="Referências de aplicação">
        <p className="eyebrow mb-10 flex items-center gap-4 text-champagne">
          <span className="h-px w-10 bg-champagne" /> Referências de aplicação
        </p>
        <div className="grid gap-6 md:grid-cols-12">
          {stone.applicationImages.map((key, i) => (
            <figure key={key} className={i === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-24'} data-reveal="fade">
              <div className={`overflow-hidden ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}>
                <img data-zoom src={asset(`images/applications/${key}.webp`)} alt={`Referência de aplicação: ${key}`} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 text-[0.62rem] uppercase tracking-[0.22em] text-ivory/40">Imagem conceitual de aplicação</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* semelhantes */}
      <section className="border-t border-ivory/10 bg-graphite/40" aria-label="Materiais semelhantes">
        <div className="mx-auto max-w-[1680px] px-6 py-24 md:px-10 md:py-32 xl:px-14">
          <h2 className="display mb-14 text-4xl md:text-5xl">Materiais visualmente semelhantes</h2>
          <div className="grid gap-10 sm:grid-cols-3">
            {similar.map((s) => (
              <Link key={s.slug} to={`/pedra/${s.slug}`} className="group block">
                <div className="aspect-[1.71] overflow-hidden">
                  <img src={stoneImage(s.slug, 'md')} alt={`Chapa de ${s.name}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1600ms] ease-[var(--ease-lux)] group-hover:scale-105" />
                </div>
                <p className="eyebrow mt-5 text-ivory/45">{categoryLabels[s.category]}</p>
                <p className="display mt-2 flex items-center justify-between text-3xl">
                  {s.name} <ArrowRight className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </p>
              </Link>
            ))}
          </div>
          <div className="mt-20 flex items-center justify-between border-t border-ivory/10 pt-8 text-sm">
            <Link to={`/pedra/${prev.slug}`} className="link-quiet text-ivory/60 hover:text-ivory">
              <ArrowLeft /> {prev.name}
            </Link>
            <Link to={`/pedra/${next.slug}`} className="link-quiet text-ivory/60 hover:text-ivory">
              {next.name} <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* barra de seleção fixa */}
      <div className="sticky bottom-0 z-30 border-t border-ivory/10 bg-onyx/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1680px] items-center justify-between gap-4 px-6 py-4 md:px-10 xl:px-14">
          <div className="flex min-w-0 items-center gap-4">
            <span className="hidden h-9 w-14 shrink-0 bg-cover sm:block" style={{ backgroundImage: `url(${stoneImage(stone.slug, 'sm')})`, filter: look.filter }} />
            <p className="truncate text-sm">
              <span className="font-serif text-lg">{stone.name}</span>
              <span className="text-ivory/45"> · {finishInfo[active].label}</span>
            </p>
          </div>
          <a href={consult} target="_blank" rel="noopener noreferrer" className="btn-line shrink-0 !px-5 !py-3">
            <WhatsApp className="h-4 w-4" /> <span className="hidden sm:inline">Consultar este material</span><span className="sm:hidden">Consultar</span>
          </a>
        </div>
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[140px_1fr] gap-6 border-b border-ivory/10 py-4 text-sm md:grid-cols-[180px_1fr]">
      <span className="label pt-0.5">{label}</span>
      <span className="text-ivory/80">{value}</span>
    </div>
  )
}
