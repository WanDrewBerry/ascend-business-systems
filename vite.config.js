
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { getPageSeo, getSeoTags, seoRoutes } from './shared/seoConfig.js'

const seoPlaceholder = '<!-- route-seo -->'

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function renderSeoHtml(template, page) {
  if (!template.includes(seoPlaceholder)) {
    throw new Error('The index.html template is missing its route-seo placeholder.')
  }

  const markup = getSeoTags(page).map(({ tag, attributes, content }) => {
    const props = Object.entries(attributes)
      .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
      .join('')
    if (content === undefined) return `<${tag}${props}>`
    return `<${tag}${props}>${tag === 'script' ? content : escapeHtml(content)}</${tag}>`
  })

  return template.replace(seoPlaceholder, () => markup.join('\n  '))
}

function routeSeo() {
  return {
    name: 'route-seo',
    transformIndexHtml(html, context) {
      if (!context.server) return html
      const path = (context.originalUrl ?? context.path).split('?')[0]
      return renderSeoHtml(html, getPageSeo(path))
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset' || typeof index.source !== 'string') {
          this.error('Expected Vite to emit index.html before generating route metadata.')
        }

        const template = index.source
        index.source = renderSeoHtml(template, seoRoutes['/'])

        const redirects = []
        const sitemap = []
        for (const [path, page] of Object.entries(seoRoutes)) {
          sitemap.push(`  <url><loc>${escapeHtml(page.canonical)}</loc></url>`)
          if (path === '/') continue

          // Cloudflare Pages serves flat HTML files at their extensionless paths.
          this.emitFile({
            type: 'asset',
            fileName: `${path.slice(1)}.html`,
            source: renderSeoHtml(template, page),
          })
          redirects.push(`${path}/ ${path} 301`)
        }

        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: renderSeoHtml(template, getPageSeo('/404')),
        })
        this.emitFile({
          type: 'asset',
          fileName: '_redirects',
          source: `${redirects.join('\n')}\n`,
        })
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.join('\n')}\n</urlset>\n`,
        })
      },
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    routeSeo(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
