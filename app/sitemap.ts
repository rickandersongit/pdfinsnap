import type { MetadataRoute } from 'next'
import { tier1Slugs, allVariantSlugs } from '@/lib/seoRoutes'

const BASE = 'https://pdfinsnap.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const home: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: 'monthly', priority: 1 },
  ]

  const tier1: MetadataRoute.Sitemap = tier1Slugs().map((slug) => ({
    url: `${BASE}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.9,
  }))

  const variants: MetadataRoute.Sitemap = allVariantSlugs().map((slug) => ({
    url: `${BASE}/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }))

  const legal: MetadataRoute.Sitemap = ['about', 'privacy', 'terms'].map((slug) => ({
    url: `${BASE}/${slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }))

  return [...home, ...tier1, ...variants, ...legal]
}
