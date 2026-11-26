import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.ts'

export default defineConfig(({ mode }) => {
  const configuredUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL?.trim()
  const siteUrl = configuredUrl ? new URL('/', configuredUrl) : undefined
  if (siteUrl && (siteUrl.protocol !== 'https:' || siteUrl.username || siteUrl.password)) {
    throw new Error('VITE_SITE_URL must be a public HTTPS origin without credentials.')
  }
  const shareImage = siteUrl ? new URL('share-card.png', siteUrl).href : undefined

  return {
    plugins: [react(), tailwindcss(), {
      name: 'portfolio-metadata',
      generateBundle() {
        const sitemapUrl = siteUrl ? new URL('sitemap.xml', siteUrl).href : undefined
        this.emitFile({
          type: 'asset',
          fileName: 'robots.txt',
          source: sitemapUrl ? `User-agent: *\nAllow: /\nSitemap: ${sitemapUrl}\n` : 'User-agent: *\nDisallow: /\n',
        })
        if (siteUrl) {
          const canonical = siteUrl.href.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${canonical}</loc></url></urlset>\n`,
          })
        }
      },
      transformIndexHtml: {
        handler: () => [
          {
            tag: 'script',
            attrs: { type: 'application/ld+json' },
            children: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: profile.name,
              description: profile.role,
              url: siteUrl?.href,
              sameAs: [profile.github, profile.linkedin].filter(Boolean),
            }).replace(/</g, '\\u003c'),
          },
          { tag: 'meta', attrs: { name: 'twitter:card', content: shareImage ? 'summary_large_image' : 'summary' } },
          { tag: 'meta', attrs: { name: 'robots', content: siteUrl ? 'index, follow' : 'noindex, follow' } },
          ...(siteUrl && shareImage ? [
            { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:image', content: shareImage } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Kaveesha Gunarathne portfolio' } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage } },
            { tag: 'meta', attrs: { name: 'twitter:image:alt', content: 'Kaveesha Gunarathne portfolio' } },
          ] : []),
        ],
      },
    }],
  }
})
