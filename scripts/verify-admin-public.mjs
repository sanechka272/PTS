import assert from 'node:assert/strict'
const origin=process.env.TEST_ORIGIN||'https://pts.oleksandr9german.workers.dev'
const page=await fetch(origin+'/admin',{redirect:'manual'})
assert.equal(page.status,200)
assert.match(page.headers.get('x-robots-tag')||'',/noindex/i)
assert.match(page.headers.get('cache-control')||'',/no-store/i)
const html=await page.text()
assert.match(html,/SEO Command Center/i)
for(const endpoint of ['data','audit-history?path=%2F']){
 const r=await fetch(origin+'/api/admin/'+endpoint)
 assert.equal(r.status,401,endpoint)
 assert.match(r.headers.get('cache-control')||'',/no-store/i)
}
const bad=await fetch(origin+'/api/admin/task',{method:'POST',headers:{origin:'https://untrusted.invalid','content-type':'application/json'},body:'{}'})
assert.equal(bad.status,403)
const publicPage=await fetch(origin+'/products')
assert.equal(publicPage.status,200)
assert.match(await publicPage.text(),/pp-product/)
console.log('PASS: admin noindex, no-store, anonymous access denied, origin checks, public products route.')
