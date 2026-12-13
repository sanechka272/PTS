import type { Metadata } from 'next'
import { publishedCases } from './performance-cases'

export const brand = 'PTS Cooperation'
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pts.oleksandr9german.workers.dev').origin
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href
export const organizationId = absoluteUrl('/#organization')
export const websiteId = absoluteUrl('/#website')
export const staticPages = {
  '/': { title: 'Performance-маркетинг та digital-рішення', description: 'PTS Cooperation — performance-маркетингова команда: залучення клієнтів, SEO/GEO, веброзробка, креатив, автоматизація та аналітика.', name: 'Головна', type: 'WebPage' },
  '/about': { title: 'Про нас', description: 'PTS Cooperation — команда маркетингу, дизайну, розробки та аналітики. Наш підхід до зростання бізнесу та контакти.', name: 'Про нас', type: 'AboutPage' },
  '/services': { title: 'Послуги performance-маркетингу та веброзробки', description: 'Рекламні канали, SEO/GEO, email і Telegram-маркетинг, розробка сайтів та квізів, CRM, аналітика і стратегія PTS Cooperation.', name: 'Послуги', type: 'CollectionPage' },
  '/cases': { title: 'Кейси performance-маркетингу', description: 'Реальні клієнтські кейси PTS Cooperation: завдання, рекламна стратегія, реалізація та підтверджені результати.', name: 'Кейси', type: 'CollectionPage' },
  '/sites': { title: 'Наші сайти — портфоліо веброзробки', description: 'Портфоліо реалізованих сайтів та digital-продуктів PTS Cooperation. Перегляньте проєкти в інтерактивній галереї.', name: 'Наші сайти', type: 'CollectionPage' },
  '/team': { title: 'Команда PTS', description: 'Спеціалісти PTS Cooperation з performance-маркетингу, веброзробки, дизайну та аналітики.', name: 'Команда', type: 'AboutPage' },
} as const
export type StaticPath = keyof typeof staticPages
export const indexablePaths = [...Object.keys(staticPages), ...publishedCases.map(p => '/cases/' + p.slug)]
export function pageMetadata(path: string, title: string, description: string, image = '/art/pts-new-hero-art.webp'): Metadata {
  const url = absoluteUrl(path)
  const fullTitle = title + ' | ' + brand
  return {
    title, description, alternates: { canonical: url },
    openGraph: { type: 'website', url, siteName: brand, locale: 'uk_UA', title: fullTitle, description, images: [{ url: absoluteUrl(image), alt: brand }] },
    twitter: { card: 'summary_large_image', title: fullTitle, description, images: [absoluteUrl(image)] },
  }
}
export const staticMetadata = (path: StaticPath) => pageMetadata(path, staticPages[path].title, staticPages[path].description)
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', '@id': organizationId, name: brand, url: absoluteUrl('/'), logo: absoluteUrl('/art/pts-official-logo.png') },
    { '@type': 'WebSite', '@id': websiteId, name: brand, url: absoluteUrl('/'), publisher: { '@id': organizationId }, inLanguage: 'uk' },
  ],
}
export function pageSchema(path: string, name: string, description: string, type = 'WebPage', parents: {path:string; name:string}[] = []) {
  const url = absoluteUrl(path)
  const crumbId = url + '#breadcrumbs'
  const trail = [{path:'/',name:'Головна'}, ...parents, {path,name}]
  const graph: Record<string, unknown>[] = [
    { '@type': type, '@id': url + '#webpage', url, name, description, inLanguage: 'uk', isPartOf: { '@id': websiteId }, publisher: { '@id': organizationId }, ...(path === '/' ? {} : {breadcrumb:{'@id':crumbId}}) },
  ]
  if (path !== '/') graph.push({ '@type':'BreadcrumbList', '@id':crumbId, itemListElement:trail.map((item,i)=>({'@type':'ListItem',position:i+1,name:item.name,item:absoluteUrl(item.path)})) })
  return {'@context':'https://schema.org','@graph':graph}
}
export function staticSchema(path: StaticPath) {
  const schema=pageSchema(path,staticPages[path].name,staticPages[path].description,staticPages[path].type)
  if(path==='/cases') schema['@graph'].push({'@type':'ItemList','@id':absoluteUrl('/cases#case-list'),itemListElement:publishedCases.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.name,url:absoluteUrl('/cases/'+p.slug)}))})
  return schema
}
export function serviceSchema(services:{id:string;name:string;text:string;items:string[]}[]){return {'@context':'https://schema.org','@graph':services.map(s=>({'@type':'Service','@id':absoluteUrl('/services#'+s.id),name:s.name,description:s.text,serviceType:s.items,provider:{'@id':organizationId},url:absoluteUrl('/services#'+s.id)}))}}
export function caseTitle(name:string, category:string) { return 'Кейс ' + name + ' — ' + category }
