import { site } from '../config/site'
import { asset } from '../lib/asset'

/** Logotipo tipográfico provisório. Defina `site.logo` para usar o arquivo oficial. */
export function Logo({ className = '' }: { className?: string }) {
  if (site.logo) return <img src={asset(site.logo)} alt={site.name} className={`h-9 w-auto ${className}`} />
  return (
    <span className={`flex items-center gap-3 ${className}`} aria-label={site.name}>
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="shrink-0">
        <rect x="0.5" y="0.5" width="29" height="29" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <path d="M5 21 C 11 17, 14 12, 25 8" fill="none" stroke="#A58B60" strokeWidth="1" />
        <path d="M5 24 C 12 21, 18 18, 25 15" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.6" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.15rem] tracking-[0.04em]">Pedras Beira Rio</span>
        <span className="mt-1 text-[0.55rem] font-medium tracking-[0.5em] text-travertine">II · PEDRAS NATURAIS</span>
      </span>
    </span>
  )
}
