import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
export default function robots(): MetadataRoute.Robots {
  // Preview hosts use X-Robots-Tag rather than blocking crawling of noindex.
  // No change to AI training-crawler policy without explicit approval.
  return { rules: { userAgent:'*', allow:'/', disallow:'/api/' }, sitemap:absoluteUrl('/sitemap.xml') }
}
