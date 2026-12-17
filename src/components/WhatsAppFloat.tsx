import { useEffect, useState } from 'react'
import { whatsappLink, defaultMessage } from '../lib/whatsapp'
import { WhatsApp } from './Icons'

/** Botão flutuante discreto, monocromático. Aparece após a primeira dobra. */
export function WhatsAppFloat() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.6)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <a
      href={whatsappLink(defaultMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar pelo WhatsApp"
      className={`group fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-champagne/50 bg-onyx/70 text-ivory backdrop-blur-md transition-all duration-700 ease-[var(--ease-lux)] hover:border-champagne hover:bg-champagne hover:text-onyx md:bottom-8 md:right-8 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <WhatsApp className="h-5 w-5" />
      <span className="pointer-events-none absolute right-full mr-4 whitespace-nowrap bg-onyx/80 px-4 py-2 text-[0.62rem] uppercase tracking-[0.22em] text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100">
        Atendimento
      </span>
    </a>
  )
}
