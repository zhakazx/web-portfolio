import { socials } from '@/data/profile'

/** Origin of the live site, filled in at build time by vite.config.ts. */
export const siteUrl = __SITE_URL__

export const siteName = 'Zhaka Hidayat Yasir'

/** Every page that belongs in the sitemap. */
export const pages = ['/', '/projects', '/about', '/contact'] as const

export const absolute = (path: string) => new URL(path, siteUrl).href

interface Page {
  path: (typeof pages)[number]
  title: string
  description: string
}

/** Head tags for one page: search result, link preview, and canonical URL. */
export function seo({ path, title, description }: Page) {
  const url = absolute(path)
  const image = absolute('/og.jpg')
  const imageAlt =
    'The words “welcome to my portfolio” in mixed lettering with a silver skeleton key, by zhakazx, fullstack developer'

  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: siteName },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@zhakazx' },
      { name: 'twitter:creator', content: '@zhakazx' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: image },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}

/** Tells search engines who the site is about. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': absolute('/#website'),
      url: absolute('/'),
      name: siteName,
      inLanguage: 'en',
      publisher: { '@id': absolute('/#person') },
    },
    {
      '@type': 'Person',
      '@id': absolute('/#person'),
      name: siteName,
      alternateName: 'zhakazx',
      url: absolute('/'),
      image: absolute('/zhaka.jpg'),
      jobTitle: 'Fullstack Developer',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Makassar',
        addressCountry: 'ID',
      },
      sameAs: socials.map((social) => social.href),
    },
  ],
}
