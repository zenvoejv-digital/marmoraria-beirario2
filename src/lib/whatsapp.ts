import { site } from '../config/site'

/** Monta o link do WhatsApp. Sem número configurado, abre o WhatsApp para escolher o contato. */
export function whatsappLink(message: string) {
  const text = encodeURIComponent(message)
  const number = site.whatsapp.replace(/\D/g, '')
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`
}

export const defaultMessage = `Olá! Conheci a ${site.name} pelo site e gostaria de um atendimento.`
