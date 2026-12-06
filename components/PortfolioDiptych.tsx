'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

const cases=[{slug:'the-camp',name:'The Camp'},{slug:'aqua-crystal',name:'Aqua Crystal'},{slug:'mk-invest',name:'MK-Invest'},{slug:'reset-clinic',name:'Reset Clinic'}]
export default function PortfolioDiptych(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const q=gsap.utils.selector(el)
   const reveal=(selector:string,trigger:string)=>{
    const targets=q(selector)
    const section=el.querySelector(trigger)
    if(!section||!targets.length)return
    gsap.fromTo(targets,{y:22,opacity:0},{y:0,opacity:1,duration:.82,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:section,start:'top 88%',once:true}})
   }
   reveal('.portfolio-cases-copy .portfolio-title-line>span,.portfolio-cases-copy p,.portfolio-preview,.portfolio-cases-cta','.portfolio-cases-copy')
   reveal('.portfolio-sites-copy .portfolio-title-line>span,.portfolio-sites-copy p,.portfolio-sites-cta','.portfolio-sites-copy')
   const desktop=gsap.matchMedia()
   desktop.add('(min-width:901px)',()=>{
    const top=el.querySelector('.portfolio-art-statue img')
    const bottom=el.querySelector('.portfolio-art-wave img')
    if(top)gsap.fromTo(top,{scale:1.035},{scale:1,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'center center',scrub:.7}})
    if(bottom)gsap.fromTo(bottom,{scale:1.035,yPercent:1},{scale:1,yPercent:0,ease:'none',scrollTrigger:{trigger:el,start:'center bottom',end:'bottom center',scrub:.7}})
    gsap.fromTo(q('.portfolio-browser-glint'),{xPercent:-120,opacity:0},{xPercent:120,opacity:.22,duration:1.5,ease:'power2.inOut',scrollTrigger:{trigger:el,start:'center 80%',once:true}})
   })
   let alive=true
   document.fonts.ready.then(()=>{if(alive)ScrollTrigger.refresh()})
   return()=>{alive=false;desktop.revert()}
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="portfolio-diptych portfolio-editorial" aria-label="Портфоліо PTS">
  <div className="portfolio-art-statue" aria-hidden="true"><picture><source media="(max-width:900px)" srcSet="/portfolio/statue-mobile.webp"/><img src="/portfolio/statue-layer.webp" alt="" width={1648} height={928} loading="lazy" decoding="async"/></picture></div>
  <div className="portfolio-kicker"><span/>РЕАЛЬНІ ПРОЄКТИ.<br/>ВИМІРНИЙ РЕЗУЛЬТАТ.</div>
  <div className="portfolio-cases-copy">
   <TransitionLink href="/cases" className="portfolio-heading"><h2><span className="portfolio-title-line"><span>КЕЙСИ<span className="portfolio-period">.</span></span></span></h2></TransitionLink>
   <p>Рекламні кампанії, які розвивають бізнес.</p>
  </div>
  <div className="portfolio-previews">{cases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} aria-label={p.name} className="portfolio-preview"><img src={'/portfolio/thumb-'+(i+1)+'.webp'} alt="" width={250} height={208} loading="lazy" decoding="async"/><span>{p.name} ↗</span></TransitionLink>)}</div>
  <TransitionLink href="/cases" className="portfolio-cta portfolio-cases-cta">ПЕРЕГЛЯНУТИ ВСІ КЕЙСИ <span aria-hidden="true">↗</span></TransitionLink>
  <div className="portfolio-art-wave" aria-hidden="true"><picture><source media="(max-width:900px)" srcSet="/portfolio/wave-mobile.webp"/><img src="/portfolio/wave-layer.webp" alt="" width={1648} height={928} loading="lazy" decoding="async"/></picture><div className="portfolio-browser-glint"/></div>
  <svg className="portfolio-tear" viewBox="0 0 1648 928" preserveAspectRatio="none" aria-hidden="true"><path d="M0 530 L21 527 44 528 68 522 101 520 134 525 163 530 195 538 226 546 256 548 283 554 316 557 348 561 381 558 412 561 442 565 470 572 503 578 534 585 566 591 597 599 632 606 658 609 688 606 718 600 749 594 781 588 812 582 844 574 875 566 906 558 938 552 968 547 997 543 1029 539 1060 535 1090 531 1120 527 1152 524 1180 524 1212 529 1244 534 1275 536 1305 534 1338 530 1367 526 1399 521 1430 516 1462 512 1494 508 1524 504 1555 500 1587 496 1618 494 1648 490" fill="none" stroke="#e7dcc8" strokeWidth="8" strokeLinejoin="round"/><path d="M0 530 L21 527 44 528 68 522 101 520 134 525 163 530 195 538 226 546 256 548 283 554 316 557 348 561 381 558 412 561 442 565 470 572 503 578 534 585 566 591 597 599 632 606 658 609 688 606 718 600 749 594 781 588 812 582 844 574 875 566 906 558 938 552 968 547 997 543 1029 539 1060 535 1090 531 1120 527 1152 524 1180 524 1212 529 1244 534 1275 536 1305 534 1338 530 1367 526 1399 521 1430 516 1462 512 1494 508 1524 504 1555 500 1587 496 1618 494 1648 490" fill="none" stroke="#fff5e4" strokeWidth="2" strokeDasharray="3 6" opacity=".7"/></svg>
  <div className="portfolio-sites-copy"><span className="portfolio-small-rule"/><TransitionLink href="/sites" className="portfolio-heading"><h2><span className="portfolio-title-line"><span>НАШІ</span></span><span className="portfolio-title-line"><span>САЙТИ<span className="portfolio-period">.</span></span></span></h2></TransitionLink><p>Продуктові сайти, що конвертують.</p></div>
  <TransitionLink href="/sites" className="portfolio-cta portfolio-sites-cta">ДИВИТИСЯ ПРОЄКТИ <span aria-hidden="true">↗</span></TransitionLink>
 </section>
}
