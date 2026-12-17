/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFÓLIO — estrutura editável.
 *  `illustrative: true` marca imagens conceituais (referências de aplicação),
 *  que NÃO são projetos executados pela empresa. Ao receber fotos reais,
 *  coloque-as em /public/images/projects/ e troque para `illustrative: false`.
 * ─────────────────────────────────────────────────────────────
 */
export interface Project {
  id: string
  category: string
  title: string
  material: string
  stoneSlug?: string
  image: string
  description: string
  illustrative: boolean
  /** Layout na grade editorial. */
  size: 'wide' | 'tall' | 'regular'
}

export const projects: Project[] = [
  {
    id: 'cozinhas',
    category: 'Cozinhas e espaços gourmet',
    title: 'Ilha monolítica',
    material: 'Calacatta Gold',
    stoneSlug: 'calacatta-gold',
    image: 'images/applications/cozinha.webp',
    description:
      'Ilha com tampo e frontal contínuos, aproveitando o desenho dos veios em toda a peça. Junta em meia-esquadria para leitura monolítica.',
    illustrative: true,
    size: 'wide',
  },
  {
    id: 'banheiros',
    category: 'Banheiros e lavabos',
    title: 'Lavabo em contraste',
    material: 'Nero Marquina e Travertino Romano',
    stoneSlug: 'nero-marquina',
    image: 'images/applications/banheiro.webp',
    description: 'Parede integral em mármore negro e bancada suspensa em travertino, num diálogo entre luz e sombra.',
    illustrative: true,
    size: 'tall',
  },
  {
    id: 'salas',
    category: 'Salas e áreas sociais',
    title: 'Piso contínuo',
    material: 'Quartzito Taj Mahal',
    stoneSlug: 'quartzito-taj-mahal',
    image: 'images/applications/sala.webp',
    description: 'Piso em grandes formatos com paginação contínua, valorizando a luz natural e a amplitude do ambiente.',
    illustrative: true,
    size: 'regular',
  },
  {
    id: 'escadas',
    category: 'Escadas e revestimentos',
    title: 'Escada em travertino',
    material: 'Travertino Romano',
    stoneSlug: 'travertino-romano',
    image: 'images/applications/escada.webp',
    description: 'Degraus maciços com espelhos no mesmo material, para uma leitura escultórica e serena.',
    illustrative: true,
    size: 'tall',
  },
  {
    id: 'fachadas',
    category: 'Fachadas',
    title: 'Fachada ventilada',
    material: 'Branco Paraná',
    stoneSlug: 'branco-parana',
    image: 'images/applications/fachada.webp',
    description: 'Placas de granito em paginação modular, unindo durabilidade e uma presença arquitetônica marcante.',
    illustrative: true,
    size: 'wide',
  },
  {
    id: 'corporativos',
    category: 'Ambientes corporativos',
    title: 'Recepção escultórica',
    material: 'Verde Alpi',
    stoneSlug: 'verde-alpi',
    image: 'images/applications/corporativo.webp',
    description: 'Balcão monolítico como peça central da recepção, comunicando solidez e identidade.',
    illustrative: true,
    size: 'regular',
  },
]
