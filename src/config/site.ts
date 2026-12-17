/**
 * ─────────────────────────────────────────────────────────────
 *  DADOS DA EMPRESA — edite aqui.
 *  Campos vazios ("") ficam ocultos no site publicado.
 *  Nada aqui foi inventado: preencha apenas com dados confirmados.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'Pedras Beira Rio II',
  shortName: 'Beira Rio II',
  tagline: 'A beleza da natureza. A exclusividade de cada projeto.',
  description:
    'Pedras ornamentais, mármores, quartzitos e revestimentos naturais selecionados para projetos residenciais e comerciais de alto padrão.',

  /** URL final do site (também configurável por VITE_SITE_URL). */
  url: import.meta.env.VITE_SITE_URL || 'https://www.pedrasbeirario2.com.br',

  /**
   * WhatsApp com DDI + DDD + número, só dígitos. Ex.: '5521999998888'.
   * PREENCHER. Enquanto vazio, os botões abrem o WhatsApp para o visitante escolher o contato.
   */
  whatsapp: '',

  instagram: 'https://www.instagram.com/pedrasbeirario.2/',
  instagramHandle: '@pedrasbeirario.2',

  /** PREENCHER com dados confirmados. */
  email: '',
  phoneDisplay: '',
  address: {
    street: '',
    district: '',
    city: '',
    state: '',
    zip: '',
    mapsUrl: '',
  },
  hours: [
    // { days: 'Segunda a sexta', time: '08h às 18h' },
  ] as { days: string; time: string }[],

  /** Dados legais para a política de privacidade. PREENCHER. */
  legal: {
    companyName: '',
    cnpj: '',
    privacyEmail: '',
  },

  /**
   * Logo: coloque o arquivo em /public/images/logo.svg (ou .png) e informe o caminho.
   * Enquanto vazio, o site usa o logotipo tipográfico.
   */
  logo: '',

  /**
   * Hero: troque por uma fotografia ou vídeo real de ambiente (ideal: 2400px de largura, WebP/AVIF).
   * A imagem atual é uma textura demonstrativa.
   */
  hero: {
    image: 'images/editorial/hero.webp',
    video: '', // ex.: 'videos/hero.mp4'
    poster: 'images/editorial/hero.webp',
  },

  /**
   * Categorias exibidas nos filtros. Somente as marcadas como true aparecem,
   * e apenas se houver ao menos uma pedra cadastrada nelas.
   */
  categories: {
    marmores: true,
    granitos: true,
    quartzitos: true,
    travertinos: true,
    superficies: true,
  },

  /** Endpoint opcional para receber formulários (JSON via POST). Ver .env.example */
  leadEndpoint: import.meta.env.VITE_LEAD_ENDPOINT || '',

  credits: { name: 'Zenvo', description: 'Desenvolvimento e Marketing Digital', url: '' },
}

export const isPreviewBuild = import.meta.env.MODE === 'preview' || import.meta.env.DEV
