import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { profile } from './src/data/profile.ts'

export default defineConfig(({ mode }) => {
  const configuredUrl = loadEnv(mode, process.cwd(), 'VITE_').VITE_SITE_URL
  const siteUrl = configuredUrl ? new URL('/', configuredUrl) : undefined
  const shareImage = siteUrl ? new URL('share-card.png', siteUrl).href : undefined

  return {
    plugins: [react(), tailwindcss(), {
      name: 'portfolio-metadata',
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
          ...(siteUrl && shareImage ? [
            { tag: 'link', attrs: { rel: 'canonical', href: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:url', content: siteUrl.href } },
            { tag: 'meta', attrs: { property: 'og:image', content: shareImage } },
            { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
            { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
            { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Kaveesha Gunarathne portfolio' } },
            { tag: 'meta', attrs: { name: 'twitter:image', content: shareImage } },
          ] : []),
        ],
      },
    }],
  }
})
