/**
 * ─────────────────────────────────────────────────────────────
 *  CATÁLOGO DE PEDRAS — estrutura editável.
 *  Para adicionar uma pedra: copie um bloco, altere o slug (único, sem acento)
 *  e coloque as imagens em /public/images/stones/ com o mesmo nome do slug:
 *    {slug}.webp     (≈1300px, cards e 3D)
 *    {slug}-xl.webp  (≈2600px, zoom)
 *    {slug}-sm.webp  (≈520px, miniaturas)
 *  Para remover: apague o bloco. O layout se ajusta sozinho.
 *
 *  IMPORTANTE: as pedras abaixo são EXEMPLOS DEMONSTRATIVOS e as imagens são
 *  texturas ilustrativas. Substitua pelo catálogo oficial e por fotos reais das chapas.
 * ─────────────────────────────────────────────────────────────
 */

export type CategoryId = 'marmores' | 'granitos' | 'quartzitos' | 'travertinos' | 'superficies'

export const categoryLabels: Record<CategoryId, string> = {
  marmores: 'Mármores',
  granitos: 'Granitos',
  quartzitos: 'Quartzitos',
  travertinos: 'Travertinos',
  superficies: 'Superfícies especiais',
}

export type Finish = 'polido' | 'levigado' | 'escovado' | 'apicoado' | 'flameado' | 'estucado'

export const finishInfo: Record<Finish, { label: string; text: string }> = {
  polido: { label: 'Polido', text: 'Brilho espelhado que intensifica cores e veios.' },
  levigado: { label: 'Levigado', text: 'Toque acetinado e aspecto fosco, com reflexo suave.' },
  escovado: { label: 'Escovado', text: 'Superfície texturizada e tátil, de aparência envelhecida.' },
  apicoado: { label: 'Apicoado', text: 'Textura rústica e antiderrapante, para áreas externas.' },
  flameado: { label: 'Flameado', text: 'Acabamento térmico rugoso, indicado para pisos externos.' },
  estucado: { label: 'Estucado', text: 'Poros preenchidos e superfície uniforme.' },
}

export interface Stone {
  slug: string
  name: string
  category: CategoryId
  tone: string
  /** Frase curta de apresentação. */
  headline: string
  description: string
  characteristics: string[]
  applications: string[]
  finishes: Finish[]
  technical: { label: string; value: string }[]
  /** Chaves de imagens em /public/images/applications usadas como referência de aplicação. */
  applicationImages: string[]
  similar: string[]
  /** Cor de apoio para fundos e transições (hex). */
  accent: string
  /** true = item demonstrativo, ainda não confirmado no estoque. */
  demo: boolean
}

export const stones: Stone[] = [
  {
    slug: 'calacatta-gold',
    name: 'Calacatta Gold',
    category: 'marmores',
    tone: 'Branco com veios dourados e cinza',
    headline: 'A luminosidade clássica do mármore italiano.',
    description:
      'Fundo branco luminoso atravessado por veios marcantes em tons de dourado e cinza. Uma pedra de presença escultórica, que transforma superfícies em protagonistas.',
    characteristics: ['Veios amplos e expressivos', 'Fundo branco de alta luminosidade', 'Composição única em cada chapa'],
    applications: ['Ilhas e bancadas', 'Painéis e paredes de destaque', 'Banheiros e lavabos', 'Mobiliário'],
    finishes: ['polido', 'levigado', 'escovado'],
    technical: [
      { label: 'Família', value: 'Mármore' },
      { label: 'Origem típica', value: 'Região de Carrara, Itália' },
      { label: 'Uso', value: 'Interno' },
      { label: 'Cuidados', value: 'Sensível a ácidos; recomenda-se impermeabilização' },
    ],
    applicationImages: ['cozinha', 'banheiro'],
    similar: ['calacatta-viola', 'quartzito-taj-mahal', 'branco-parana'],
    accent: '#E9E3D8',
    demo: true,
  },
  {
    slug: 'calacatta-viola',
    name: 'Calacatta Viola',
    category: 'marmores',
    tone: 'Branco com veios bordô e violeta',
    headline: 'Intensidade e caráter em cada veio.',
    description:
      'Veios largos em bordô e violeta sobre fundo branco criam um desenho dramático e autoral. Indicado para quem busca um material de personalidade inconfundível.',
    characteristics: ['Contraste dramático', 'Veios largos e orgânicos', 'Forte identidade visual'],
    applications: ['Lavabos', 'Painéis e paredes de destaque', 'Mesas e peças de mobiliário', 'Bancadas'],
    finishes: ['polido', 'levigado'],
    technical: [
      { label: 'Família', value: 'Mármore' },
      { label: 'Origem típica', value: 'Toscana, Itália' },
      { label: 'Uso', value: 'Interno' },
      { label: 'Cuidados', value: 'Sensível a ácidos; recomenda-se impermeabilização' },
    ],
    applicationImages: ['banheiro', 'sala'],
    similar: ['calacatta-gold', 'quartzito-patagonia', 'nero-marquina'],
    accent: '#E7DCDA',
    demo: true,
  },
  {
    slug: 'nero-marquina',
    name: 'Nero Marquina',
    category: 'marmores',
    tone: 'Preto profundo com veios brancos',
    headline: 'A elegância absoluta do preto.',
    description:
      'Fundo negro intenso com veios brancos finos e precisos. Uma escolha de sofisticação silenciosa para ambientes de atmosfera marcante.',
    characteristics: ['Preto profundo e uniforme', 'Veios brancos finos', 'Alto contraste'],
    applications: ['Banheiros e lavabos', 'Revestimentos de parede', 'Bancadas', 'Pisos internos'],
    finishes: ['polido', 'levigado', 'escovado'],
    technical: [
      { label: 'Família', value: 'Mármore' },
      { label: 'Origem típica', value: 'País Basco, Espanha' },
      { label: 'Uso', value: 'Interno' },
      { label: 'Cuidados', value: 'Sensível a ácidos; recomenda-se impermeabilização' },
    ],
    applicationImages: ['banheiro', 'sala'],
    similar: ['verde-alpi', 'calacatta-viola', 'calacatta-gold'],
    accent: '#2A2A2A',
    demo: true,
  },
  {
    slug: 'travertino-romano',
    name: 'Travertino Romano',
    category: 'travertinos',
    tone: 'Bege com bandas naturais',
    headline: 'A matéria da arquitetura clássica.',
    description:
      'Tons quentes de bege em camadas naturais e porosidade característica. Atemporal, sereno e profundamente arquitetônico.',
    characteristics: ['Bandas horizontais naturais', 'Porosidade característica', 'Tons quentes e serenos'],
    applications: ['Pisos e escadas', 'Fachadas e revestimentos', 'Bancadas de banheiro', 'Áreas sociais'],
    finishes: ['levigado', 'escovado', 'estucado', 'polido'],
    technical: [
      { label: 'Família', value: 'Travertino' },
      { label: 'Origem típica', value: 'Tivoli, Itália' },
      { label: 'Uso', value: 'Interno e externo, conforme acabamento' },
      { label: 'Cuidados', value: 'Porosidade natural; geralmente fornecido estucado' },
    ],
    applicationImages: ['escada', 'banheiro'],
    similar: ['quartzito-taj-mahal', 'branco-parana', 'calacatta-gold'],
    accent: '#CDB79A',
    demo: true,
  },
  {
    slug: 'quartzito-taj-mahal',
    name: 'Quartzito Taj Mahal',
    category: 'quartzitos',
    tone: 'Creme com veios suaves dourados',
    headline: 'A suavidade do mármore com a força do quartzito.',
    description:
      'Fundo creme acetinado com veios delicados em tons de areia e dourado. Une a aparência suave de um mármore claro à resistência própria dos quartzitos.',
    characteristics: ['Veios suaves e fluidos', 'Tonalidade quente e luminosa', 'Alta resistência a riscos'],
    applications: ['Ilhas e bancadas de cozinha', 'Pisos', 'Espaços gourmet', 'Painéis'],
    finishes: ['polido', 'levigado', 'escovado'],
    technical: [
      { label: 'Família', value: 'Quartzito' },
      { label: 'Origem típica', value: 'Brasil' },
      { label: 'Uso', value: 'Interno e externo' },
      { label: 'Cuidados', value: 'Alta dureza; recomenda-se impermeabilização' },
    ],
    applicationImages: ['sala', 'cozinha'],
    similar: ['calacatta-gold', 'travertino-romano', 'quartzito-patagonia'],
    accent: '#E3D6C1',
    demo: true,
  },
  {
    slug: 'quartzito-patagonia',
    name: 'Quartzito Patagonia',
    category: 'quartzitos',
    tone: 'Creme translúcido com fragmentos âmbar e negros',
    headline: 'Uma composição que parece esculpida pelo tempo.',
    description:
      'Fragmentos cristalinos em creme, âmbar, cinza e negro formam um desenho brechado de grande impacto. Alguns lotes permitem retroiluminação.',
    characteristics: ['Desenho brechado', 'Áreas translúcidas', 'Peça de forte impacto visual'],
    applications: ['Painéis e paredes de destaque', 'Ilhas escultóricas', 'Bares e recepções', 'Lavabos'],
    finishes: ['polido', 'levigado'],
    technical: [
      { label: 'Família', value: 'Quartzito' },
      { label: 'Origem típica', value: 'Brasil' },
      { label: 'Uso', value: 'Interno' },
      { label: 'Cuidados', value: 'Alta dureza; retroiluminação conforme o lote' },
    ],
    applicationImages: ['corporativo', 'cozinha'],
    similar: ['calacatta-viola', 'quartzito-taj-mahal', 'verde-alpi'],
    accent: '#DCCFB8',
    demo: true,
  },
  {
    slug: 'verde-alpi',
    name: 'Verde Alpi',
    category: 'marmores',
    tone: 'Verde profundo com veios claros',
    headline: 'O verde mais nobre dos Alpes.',
    description:
      'Verde intenso e profundo entrelaçado por uma trama de veios claros. Um material de atmosfera rica, ideal para composições ousadas e sofisticadas.',
    characteristics: ['Verde profundo', 'Trama de veios claros', 'Atmosfera rica e marcante'],
    applications: ['Lavabos', 'Recepções e ambientes corporativos', 'Mesas e mobiliário', 'Painéis'],
    finishes: ['polido', 'levigado'],
    technical: [
      { label: 'Família', value: 'Mármore (serpentinito)' },
      { label: 'Origem típica', value: 'Vale de Aosta, Itália' },
      { label: 'Uso', value: 'Interno' },
      { label: 'Cuidados', value: 'Recomenda-se impermeabilização' },
    ],
    applicationImages: ['corporativo', 'banheiro'],
    similar: ['nero-marquina', 'quartzito-patagonia', 'calacatta-viola'],
    accent: '#24443A',
    demo: true,
  },
  {
    slug: 'branco-parana',
    name: 'Branco Paraná',
    category: 'granitos',
    tone: 'Branco acinzentado com movimentos',
    headline: 'Movimento e resistência em tons claros.',
    description:
      'Fundo claro com cristais negros e ondulações acinzentadas. Um granito versátil, resistente e de aparência contemporânea.',
    characteristics: ['Movimentos ondulados', 'Cristais aparentes', 'Alta resistência'],
    applications: ['Fachadas', 'Bancadas e áreas gourmet', 'Pisos internos e externos', 'Escadas'],
    finishes: ['polido', 'levigado', 'flameado', 'apicoado'],
    technical: [
      { label: 'Família', value: 'Granito' },
      { label: 'Origem típica', value: 'Paraná, Brasil' },
      { label: 'Uso', value: 'Interno e externo' },
      { label: 'Cuidados', value: 'Alta resistência à abrasão e a manchas' },
    ],
    applicationImages: ['fachada', 'cozinha'],
    similar: ['travertino-romano', 'quartzito-taj-mahal', 'calacatta-gold'],
    accent: '#D8D4CE',
    demo: true,
  },
]

export const getStone = (slug: string) => stones.find((s) => s.slug === slug)
