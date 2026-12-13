import type { MetadataRoute } from 'next'
import { absoluteUrl, indexablePaths } from '@/lib/seo'
export default function sitemap(): MetadataRoute.Sitemap {
  // No invented lastmod values; add content-specific dates only when tracked.
  return indexablePaths.map(path => ({ url: absoluteUrl(path) }))
}
