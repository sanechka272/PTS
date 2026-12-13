import assert from 'node:assert/strict'
const origin=process.env.TEST_ORIGIN || 'http://127.0.0.1:3000'
const canonical=new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://pts.oleksandr9german.workers.dev').origin
const paths=['/','/about','/services','/cases','/sites','/team',...['the-camp','reset-clinic','do-laser','aris-limassol','annsavi-clinic','811-dental-service','cyprus-real-estate','cottage-town'].map(s=>'/cases/'+s)]
const titles=new Set(), descriptions=new Set()
const get=(path,opts={})=>fetch(origin+path,{redirect:'manual',headers:{'user-agent':'Googlebot'},...opts})
const tags=(html,tag)=>[...html.matchAll(new RegExp('<'+tag+'\\b[^>]*>','gi'))].map(m=>m[0])
const attr=(tag,key)=>tag?.match(new RegExp('(?:^|\\s)'+key+'="([^"]*)"','i'))?.[1]
for(const path of paths){
  const response=await get(path)
  assert.equal(response.status,200,path)
  const html=await response.text()
  const title=html.match(/<title>(.*?)<\/title>/s)?.[1]
  const meta=tags(html,'meta')
  const description=attr(meta.find(t=>attr(t,'name')==='description'),'content')
  const link=tags(html,'link').find(t=>attr(t,'rel')==='canonical')
  assert.equal(attr(link,'href'),new URL(path,canonical).href,path+' canonical')
  assert.ok(title&&!titles.has(title),path+' title');titles.add(title)
  assert.ok(description&&!descriptions.has(description),path+' description');descriptions.add(description)
  assert.ok(/<h1\b/i.test(html),path+' server H1')
  assert.ok(!/name="robots"[^>]*content="[^"]*noindex/i.test(html),path+' HTML noindex')
  assert.ok(meta.some(t=>attr(t,'property')==='og:url'),path+' Open Graph')
  assert.ok(meta.some(t=>attr(t,'name')==='twitter:card'),path+' Twitter card')
  const blocks=[...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  assert.ok(blocks.length>=2,path+' structured data')
  for(const b of blocks)JSON.parse(b[1])
  console.log('PASS',path)
}
const sitemap=await get('/sitemap.xml');assert.equal(sitemap.status,200)
const xml=await sitemap.text()
assert.deepEqual(new Set([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1])),new Set(paths.map(p=>new URL(p,canonical).href)))
const robots=await get('/robots.txt');assert.equal(robots.status,200);assert.ok((await robots.text()).includes(canonical+'/sitemap.xml'))
const secret=await get('/next-move-404');assert.match(await secret.text(),/name="robots"[^>]*content="[^"]*noindex/)
assert.equal((await get('/cases/realtika')).status,308)
assert.equal((await get('/credits')).status,308)
assert.equal((await get('/cases/not-a-real-case')).status,404)
const preview=await get('/about');assert.match(preview.headers.get('x-robots-tag')||'',/noindex/)
console.log('SEO routes, redirects, sitemap, JSON-LD and preview controls passed')
