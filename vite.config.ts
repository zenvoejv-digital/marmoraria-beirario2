import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { stones } from './src/data/stones'

/** Gera sitemap.xml e robots.txt no build a partir do catálogo editável. */
function seoFiles(siteUrl: string): Plugin {
  return {
    name: 'seo-files',
    apply: 'build',
    generateBundle() {
      const base = siteUrl.replace(/\/$/, '')
      const urls = ['/', '/privacidade', ...stones.map((s) => `/pedra/${s.slug}`)]
      const today = new Date().toISOString().slice(0, 10)
      const xml =
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
        `\n</urlset>\n`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const siteUrl = env.VITE_SITE_URL || 'https://www.pedrasbeirario2.com.br'
  return {
    // "preview" gera uma versão com caminhos relativos e rotas por hash, para abrir em qualquer hospedagem estática
    base: mode === 'preview' ? './' : '/',
    plugins: [react(), tailwindcss(), seoFiles(siteUrl)],
    build: {
      target: 'es2020',
      chunkSizeWarningLimit: 900,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/three')) return 'three'
            if (id.includes('node_modules/gsap') || id.includes('node_modules/lenis')) return 'motion'
          },
        },
      },
    },
  }
})
