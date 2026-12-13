import {publishedCases} from '../performance-cases'
import type {Audit} from './types'
import {now} from './db'
export const auditPaths=['/','/about','/services','/cases','/sites','/products','/team',...publishedCases.map(x=>'/cases/'+x.slug),'/robots.txt','/sitemap.xml']
const attr=(tag:string,key:string)=>tag.match(new RegExp('(?:^|\\s)'+key+'\\s*=\\s*(?:"([^"]*)"|\'([^\']*)\'|([^\\s>]+))','i'))?.slice(1).find(x=>x!==undefined)||''
const clean=(s:string)=>s.replace(/<[^>]+>/g,' ').replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/\s+/g,' ').trim()
export async function auditPage(site:string,path:string):Promise<Audit>{
 const t=Date.now(),url=new URL(path,site).href
 const out:Audit={path,checked_at:now(),status:0,title:'',description:'',canonical:'',h1:0,robots:'',og:false,schema:0,images:0,missingAlt:0,ms:0,issues:[]}
 try{
  const res=await fetch(url,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15000),headers:{'user-agent':'PTS-SEO-Audit/1.0'}})
  out.status=res.status
  if(!res.ok)out.issues.push('HTTP '+res.status+(res.headers.get('location')?' — перенаправлення':''))
  const html=await res.text()
  if(path==='/robots.txt'){if(!/sitemap\s*:/i.test(html))out.issues.push('Немає Sitemap directive');if(!/user-agent\s*:/i.test(html))out.issues.push('Відповідь не схожа на robots.txt');return out}
  if(path==='/sitemap.xml'){if(!/<(?:urlset|sitemapindex)\b/i.test(html))out.issues.push('Немає валідного XML sitemap');return out}
  const head=html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[1]||html
  const meta=[...head.matchAll(/<meta\b[^>]*>/gi)].map(x=>x[0]),links=[...head.matchAll(/<link\b[^>]*>/gi)].map(x=>x[0])
  const m=(name:string)=>attr(meta.find(x=>attr(x,'name').toLowerCase()===name)||'','content')
  out.title=clean(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]||'')
  out.description=clean(m('description'));out.canonical=attr(links.find(x=>attr(x,'rel').toLowerCase()==='canonical')||'','href')
  out.robots=[m('robots'),res.headers.get('x-robots-tag')||''].filter(Boolean).join('; ')
  out.og=meta.some(x=>attr(x,'property')==='og:title')
  const content=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,'')
  out.h1=(content.match(/<h1\b/gi)||[]).length
  out.schema=[...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)].filter(x=>{try{JSON.parse(x[1]);return true}catch{return false}}).length
  const images=[...content.matchAll(/<img\b[^>]*>/gi)].map(x=>x[0])
  out.images=images.length;out.missingAlt=images.filter(x=>!/(?:^|\s)alt\s*=/i.test(x)).length
  if(!out.title)out.issues.push('Відсутній Title');else if(out.title.length>65)out.issues.push('Title понад 65 символів — перевірити сніпет')
  if(!out.description)out.issues.push('Відсутній Description');else if(out.description.length>165)out.issues.push('Description понад 165 символів — перевірити сніпет')
  if(out.h1!==1)out.issues.push('H1: '+out.h1+' — перевірити ієрархію')
  if(!out.canonical)out.issues.push('Відсутній canonical')
  else{try{if(new URL(out.canonical,url).href!==url)out.issues.push('Canonical відрізняється від URL')}catch{out.issues.push('Некоректний canonical')}}
  if(/noindex/i.test(out.robots))out.issues.push('Встановлено noindex')
  if(!out.og)out.issues.push('Відсутній og:title')
  if(!out.schema)out.issues.push('Не знайдено JSON-LD')
  if(out.missingAlt)out.issues.push('Зображення без alt: '+out.missingAlt)
 }catch{out.error='Не вдалося отримати сторінку';out.issues.push('Помилка HTTP-запиту')}
 finally{out.ms=Date.now()-t}
 return out
}
