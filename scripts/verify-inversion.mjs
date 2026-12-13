import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const origin=process.env.TEST_ORIGIN||'http://127.0.0.1:3000'
const browser=await chromium.launch({headless:true})
try{
 for(const width of [320,390,1280,1440]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'})
  const page=await context.newPage()
  await page.goto(origin+'/products')
  const toggle=page.getByRole('button',{name:'Режим інверсії'})
  await toggle.waitFor({state:'visible'})
  await toggle.click()
  await page.waitForFunction(()=>document.documentElement.dataset.ptsInverted==='true')
  assert.equal(await toggle.getAttribute('aria-pressed'),'true')
  assert.match(await page.locator('html').evaluate(el=>getComputedStyle(el).filter),/invert\(1\)/)
  assert.match(await page.locator('.pp-laptop-screen img').first().evaluate(el=>getComputedStyle(el).filter),/invert\(1\)/)
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-pts-inverted'),'true')
  await page.goto(origin+'/about#contact')
  assert.equal(await page.locator('html').getAttribute('data-pts-inverted'),'true')
  await toggle.click()
  await page.waitForFunction(()=>!document.documentElement.hasAttribute('data-pts-inverted'))
  assert.equal(await toggle.getAttribute('aria-pressed'),'false')
  await page.reload()
  assert.equal(await page.locator('html').getAttribute('data-pts-inverted'),null)
  await context.close()
  console.log('PASS inversion',width)
 }
}finally{await browser.close()}
