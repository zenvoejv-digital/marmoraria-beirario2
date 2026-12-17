import { useEffect } from 'react'
import { site } from '../config/site'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.content = content
}

export function useSeo({ title, description, path = '/' }: { title?: string; description?: string; path?: string }) {
  useEffect(() => {
    const full = title ? `${title} | ${site.name}` : `${site.name} — Pedras ornamentais, mármores e quartzitos`
    const desc = description || site.description
    document.title = full
    setMeta('name', 'description', desc)
    setMeta('property', 'og:title', full)
    setMeta('property', 'og:description', desc)
    setMeta('property', 'og:url', site.url.replace(/\/$/, '') + path)
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (!link) {
      link = document.createElement('link')
      link.rel = 'canonical'
      document.head.appendChild(link)
    }
    link.href = site.url.replace(/\/$/, '') + path
  }, [title, description, path])
}

/** JSON-LD de negócio local — inclui apenas os campos já preenchidos em site.ts. */
export function localBusinessJsonLd() {
  const a = site.address
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    description: site.description,
    url: site.url,
    sameAs: [site.instagram],
    image: site.url.replace(/\/$/, '') + '/images/og.jpg',
  }
  if (site.whatsapp) data.telephone = '+' + site.whatsapp.replace(/\D/g, '')
  if (site.email) data.email = site.email
  if (a.street && a.city) {
    data.address = {
      '@type': 'PostalAddress',
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.state,
      postalCode: a.zip,
      addressCountry: 'BR',
    }
  }
  return JSON.stringify(data)
}
