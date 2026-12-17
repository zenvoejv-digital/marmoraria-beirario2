import { site } from '../config/site'
import { whatsappLink } from './whatsapp'

export type LeadOrigin = 'Atendimento exclusivo' | 'Arquitetos e profissionais'

/**
 * Envia o formulário ao canal configurado:
 * 1. Se houver VITE_LEAD_ENDPOINT, faz POST em JSON (Formspree, n8n, Make, webhook próprio).
 * 2. Sempre devolve o link do WhatsApp com o resumo, para o atendimento continuar por lá.
 */
export async function submitLead(origin: LeadOrigin, fields: Record<string, string>) {
  const lines = Object.entries(fields)
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `• ${k}: ${v.trim()}`)
  const message = `Olá! Vim pelo site da ${site.name}.\n\n*${origin}*\n${lines.join('\n')}`

  let delivered = false
  if (site.leadEndpoint) {
    try {
      const res = await fetch(site.leadEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ origem: origin, ...fields, enviadoEm: new Date().toISOString() }),
      })
      delivered = res.ok
    } catch {
      delivered = false
    }
  }
  return { delivered, whatsapp: whatsappLink(message) }
}

export const onlyDigits = (v: string) => v.replace(/\D/g, '')

export function formatPhone(v: string) {
  const d = onlyDigits(v).slice(0, 11)
  if (d.length <= 2) return d
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`
}
