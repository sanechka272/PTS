import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3000'
const browser=await chromium.launch({headless:true})
try{
 for(const width of [320,390,440,768,820,1024,1180,1280,1440,1920]){
  const page=await browser.newPage({viewport:{width,height:1000},reducedMotion:'reduce'})
  await page.goto(origin+'/products')
  await page.locator('.pp-product').first().waitFor()
  await page.evaluate(()=>document.fonts.ready)
  const result=await page.locator('.pp-product').evaluateAll(cards=>cards.map(card=>{
   const rect=el=>el.getBoundingClientRect()
   const copy=rect(card.querySelector('.pp-product-copy')),preview=rect(card.querySelector('.pp-devices')),laptop=rect(card.querySelector('.pp-laptop')),phone=rect(card.querySelector('.pp-phone'))
   const overlap=(a,b)=>Math.min(a.right,b.right)-Math.max(a.left,b.left)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>1
   return {id:card.id,copyOverlapsPreview:overlap(copy,preview),copyOverlapsLaptop:overlap(copy,laptop),copyOverlapsPhone:overlap(copy,phone),horizontalOverflow:card.scrollWidth>card.clientWidth+1}
  }))
  for(const r of result){assert.ok(!r.copyOverlapsPreview&&!r.copyOverlapsLaptop&&!r.copyOverlapsPhone&&!r.horizontalOverflow,JSON.stringify({width,...r}))}
  console.log('PASS product previews',width)
  await page.close()
 }
}finally{await browser.close()}
