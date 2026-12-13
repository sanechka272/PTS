// Reproducible lab samples, not Lighthouse or CrUX. Run against a test server.
import {chromium} from 'playwright'
import {mkdir,writeFile} from 'node:fs/promises'
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3000'
const output=process.env.AUDIT_OUTPUT||'audit-results'
const paths=['/','/about','/services','/cases','/sites','/team','/cases/aris-limassol']
const presets=[{name:'mobile',viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true},{name:'desktop',viewport:{width:1440,height:900},deviceScaleFactor:1,isMobile:false,hasTouch:false}]
const median=(rows,k)=>{const a=rows.map(r=>r[k]).filter(v=>typeof v==='number').sort((a,b)=>a-b);return a.length===3?a[1]:null}
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-webgl']})
await mkdir(output,{recursive:true})
const results=[]
try{
 for(const preset of presets)for(const path of paths){
  const samples=[]
  for(let i=0;i<3;i++){
   const {name,...options}=preset
   const context=await browser.newContext(options)
   await context.addInitScript(()=>{window.__ptsAudit={lcp:null,cls:0};try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__ptsAudit.lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__ptsAudit.cls+=e.value}).observe({type:'layout-shift',buffered:true})}catch{}})
   const page=await context.newPage()
   const errors=[];page.on('pageerror',e=>errors.push(e.message))
   const response=await page.goto(origin+path,{waitUntil:'load',timeout:30000})
   await page.waitForTimeout(2500)
   const metrics=await page.evaluate(()=>{const n=performance.getEntriesByType('navigation')[0],a=performance.getEntriesByType('resource');return {...window.__ptsAudit,ttfb:n.responseStart,load:n.loadEventEnd,resources:a.length,resourceTransfer:a.reduce((s,e)=>s+e.transferSize,0),viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth}})
   samples.push({...metrics,status:response?.status(),pageErrors:errors})
   if(i===1)await page.screenshot({path:output+'/'+preset.name+'-'+(path==='/'?'home':path.slice(1).replaceAll('/','-'))+'.png'})
   await context.close()
  }
  const summary=Object.fromEntries(['ttfb','lcp','cls','load','resources','resourceTransfer','viewport','scrollWidth'].map(k=>[k,median(samples,k)]))
  results.push({device:preset.name,path,samples,median:summary})
  console.log(preset.name,path,summary)
 }
 await writeFile(output+'/browser-metrics.json',JSON.stringify(results,null,2))
}finally{await browser.close()}
