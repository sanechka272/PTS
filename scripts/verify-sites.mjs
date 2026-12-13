// Run against a built Next server: node scripts/verify-sites.mjs
// Playwright is an optional verification tool, not an application dependency.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
const browser=await chromium.launch({headless:true,args:['--use-angle=swiftshader','--enable-webgl']})
const origin=process.env.PTS_TEST_ORIGIN||'http://127.0.0.1:3000'
try{
 const page=await browser.newPage({viewport:{width:1440,height:900}})
 await page.addInitScript(()=>{try{sessionStorage.setItem('pts-intro-spiral-v4','1')}catch{}})
 await page.goto(origin+'/sites');await page.locator('.ref-orbit-live[data-orbit-ready=true]').waitFor()
 assert.equal(await page.locator('.ref-orbit-card').count(),19)
 const links=await page.locator('.ref-orbit-card').evaluateAll(els=>els.map(a=>a.getAttribute('href')))
 assert.equal(new Set(links).size,19)
 await page.mouse.move(720,450);await page.mouse.wheel(0,500)
 await page.waitForTimeout(2800)
 console.log('Desktop frame metrics:',await page.locator('.ref-orbit').evaluate(e=>({tickerMeanMs:e.dataset.frameMs,tickerMaxMs:e.dataset.frameMaxMs,kingMeanMs:e.dataset.kingFrameMs,kingP95Ms:e.dataset.kingP95Ms})))
 const gravity=page.getByRole('button',{name:'ZERO GRAVITY'})
 await gravity.click();assert.equal(await gravity.getAttribute('aria-pressed'),'true');assert(await page.locator('html').evaluate(e=>e.classList.contains('pts-zero-gravity')));await gravity.click()
 const first=page.locator('.ref-featured button').first();await first.click()
 await page.locator('.ref-project-dialog[open]').waitFor()
 assert.equal(await page.locator('.ref-project-dialog a[target="_blank"]').first().getAttribute('rel'),'noopener noreferrer')
 await page.getByRole('button',{name:'Закрити проєкт'}).click()
 await page.locator('.ref-project-dialog[open]').waitFor({state:'hidden'})
 const statuses=await Promise.all(links.map(async href=>({href})))
 const slugs=await page.locator('.ref-orbit-card').count()
 console.log('Unique project links:',slugs,statuses.length)
 await page.goto(origin+'/next-move-404');await page.getByRole('button',{name:'02 / FALLING KING'}).click();await page.getByRole('button',{name:'ПОЧАТИ ПАДІННЯ'}).click()
 await page.locator('.pts-game-hud').waitFor()
 assert.equal(await page.locator('.header').isVisible(),false)
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,reducedMotion:'reduce'})
 await mobile.goto(origin+'/sites');assert.equal(await mobile.locator('.ref-orbit-card').count(),19)
 assert.equal(await mobile.locator('.ref-king-canvas').count(),0)
 const nojs=await browser.newPage({javaScriptEnabled:false,viewport:{width:1440,height:900}})
 await nojs.goto(origin+'/sites');assert.equal(await nojs.locator('.ref-orbit-live').count(),0);assert.equal(await nojs.locator('.ref-orbit-card').count(),19);assert.equal(await nojs.locator('.ref-orbit-card').first().isVisible(),true)
 assert.equal(await mobile.locator('.ref-orbit-live').count(),0)
 console.log('Sites browser checks passed')
}finally{await browser.close()}
