import { Link } from 'react-router-dom'
import { isPreviewBuild, site } from '../config/site'
import { whatsappLink, defaultMessage } from '../lib/whatsapp'
import { navItems, useGoToSection } from './Header'
import { Instagram, WhatsApp } from './Icons'
import { Logo } from './Logo'

function Placeholder({ children }: { children: string }) {
  return isPreviewBuild ? <p className="italic text-ivory/30">{children}</p> : null
}

export function Footer() {
  const go = useGoToSection()
  const a = site.address
  const addressLine = [a.street, a.district].filter(Boolean).join(' — ')
  const cityLine = [a.city, a.state].filter(Boolean).join(' · ') + (a.zip ? ` · ${a.zip}` : '')

  return (
    <footer className="relative bg-onyx text-ivory" aria-label="Rodapé">
      <div className="mx-auto max-w-[1680px] px-6 pb-10 pt-28 md:px-10 md:pt-36 xl:px-14">
        <p className="display max-w-5xl text-[2.6rem] leading-[1.05] sm:text-6xl xl:text-[5.6rem]">
          A beleza da natureza. <span className="italic text-travertine">A exclusividade de cada projeto.</span>
        </p>

        <div className="mt-24 grid gap-14 border-t border-ivory/10 pt-14 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/50">{site.description}</p>
          </div>

          <nav className="lg:col-span-2" aria-label="Navegação do rodapé">
            <p className="label mb-5">Navegação</p>
            <ul className="space-y-3 text-sm">
              {navItems.map((n) => (
                <li key={n.id}>
                  <button onClick={() => go(n.id)} className="text-ivory/70 transition-colors hover:text-ivory">
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="label mb-5">Contato</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory/70 hover:text-ivory">
                  <WhatsApp className="h-4 w-4" /> {site.phoneDisplay || 'WhatsApp'}
                </a>
              </li>
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-ivory/70 hover:text-ivory">
                  <Instagram className="h-4 w-4" /> {site.instagramHandle}
                </a>
              </li>
              {site.email ? (
                <li>
                  <a href={`mailto:${site.email}`} className="text-ivory/70 hover:text-ivory">{site.email}</a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="label mb-5">Visite-nos</p>
            <div className="space-y-5 text-sm text-ivory/70">
              {addressLine ? (
                <address className="not-italic leading-relaxed">
                  {site.address.mapsUrl ? (
                    <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                      {addressLine}
                      <br />
                      {cityLine}
                    </a>
                  ) : (
                    <>
                      {addressLine}
                      <br />
                      {cityLine}
                    </>
                  )}
                </address>
              ) : (
                <Placeholder>[Endereço a confirmar em src/config/site.ts]</Placeholder>
              )}
              {site.hours.length ? (
                <ul className="space-y-1">
                  {site.hours.map((h) => (
                    <li key={h.days} className="flex justify-between gap-6">
                      <span>{h.days}</span>
                      <span className="text-ivory/50">{h.time}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <Placeholder>[Horário de atendimento a confirmar]</Placeholder>
              )}
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-5 border-t border-ivory/10 pt-8 text-[0.7rem] text-ivory/40 md:flex-row md:items-center md:justify-between md:pr-20">
          <p>
            © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            <Link to="/privacidade" className="hover:text-ivory">Política de privacidade</Link>
            <span>
              Desenvolvido por{' '}
              {site.credits.url ? (
                <a href={site.credits.url} target="_blank" rel="noopener noreferrer" className="text-ivory/60 hover:text-ivory">{site.credits.name}</a>
              ) : (
                <span className="text-ivory/60">{site.credits.name}</span>
              )}{' '}
              — {site.credits.description}.
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
