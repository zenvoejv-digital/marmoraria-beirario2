import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Logo } from './Logo'
import { Close } from './Icons'
import { useLenis, useScrollTo } from '../lib/smooth'

export const navItems = [
  { id: 'inicio', label: 'Início' },
  { id: 'essencia', label: 'Nossa essência' },
  { id: 'colecao', label: 'Coleção de pedras' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'arquitetos', label: 'Para arquitetos' },
  { id: 'contato', label: 'Contato' },
]

/** Navega para uma seção da página inicial, de qualquer rota. */
export function useGoToSection() {
  const location = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  return (id: string) => {
    if (location.pathname === '/') {
      if (id === 'inicio') scrollTo(0)
      else scrollTo(`#${id}`, id === 'colecao' ? 0 : -10)
    } else {
      navigate('/', { state: { scrollTo: id } })
    }
  }
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const go = useGoToSection()
  const lenis = useLenis()
  const location = useLocation()

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open, lenis])

  useEffect(() => setOpen(false), [location.pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const click = (id: string) => {
    setOpen(false)
    setTimeout(() => go(id), open ? 350 : 0)
  }

  const solid = scrolled || location.pathname !== '/'

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,padding,border-color] duration-700 ease-[var(--ease-lux)] ${
          solid ? 'border-b border-ivory/[0.06] bg-onyx/75 py-4 backdrop-blur-xl' : 'border-b border-transparent py-7'
        }`}
      >
        <div className="mx-auto flex max-w-[1680px] items-center justify-between px-6 md:px-10 xl:px-14">
          <button onClick={() => click('inicio')} className="text-ivory" aria-label="Pedras Beira Rio II — início">
            <Logo />
          </button>

          <nav aria-label="Principal" className="hidden items-center gap-9 xl:flex">
            {navItems.slice(1).map((item) => (
              <button
                key={item.id}
                onClick={() => click(item.id)}
                className="group relative text-[0.68rem] font-medium uppercase tracking-[0.22em] text-ivory/75 transition-colors duration-500 hover:text-ivory"
              >
                {item.label}
                <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-champagne transition-transform duration-700 ease-[var(--ease-lux)] group-hover:scale-x-100" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            <button onClick={() => click('contato')} className="btn-line hidden !px-5 !py-3 md:inline-flex">
              Solicitar atendimento exclusivo
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex h-10 w-10 flex-col items-center justify-center gap-[7px] xl:hidden"
              aria-label="Abrir menu"
              aria-expanded={open}
            >
              <span className="h-px w-7 bg-ivory" />
              <span className="h-px w-7 bg-ivory/60" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-[60] flex flex-col bg-onyx transition-[opacity,visibility] duration-700 ease-[var(--ease-lux)] xl:hidden ${
          open ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="flex items-center justify-between px-6 py-7 md:px-10">
          <Logo />
          <button onClick={() => setOpen(false)} aria-label="Fechar menu" className="p-2 text-ivory">
            <Close />
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-2 px-6 md:px-10" aria-label="Menu móvel">
          {navItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => click(item.id)}
              className="flex items-baseline gap-5 py-2 text-left"
              style={{
                transition: 'opacity .8s, transform .9s cubic-bezier(.22,1,.36,1)',
                transitionDelay: open ? `${120 + i * 60}ms` : '0ms',
                opacity: open ? 1 : 0,
                transform: open ? 'none' : 'translateY(18px)',
              }}
            >
              <span className="w-6 text-[0.65rem] tracking-[0.2em] text-champagne">{String(i + 1).padStart(2, '0')}</span>
              <span className="display text-[2.4rem] md:text-6xl">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="px-6 pb-10 md:px-10">
          <button onClick={() => click('contato')} className="btn-line w-full justify-center">
            Solicitar atendimento exclusivo
          </button>
        </div>
      </div>
    </>
  )
}
