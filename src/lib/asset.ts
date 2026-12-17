/** Resolve caminhos de /public respeitando a base do build. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export const stoneImage = (slug: string, size: 'sm' | 'md' | 'xl' = 'md') =>
  asset(`images/stones/${slug}${size === 'md' ? '' : `-${size}`}.webp`)
