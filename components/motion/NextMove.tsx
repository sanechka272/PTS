'use client'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

export default function NextMove(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 769px)',()=>{
   gsap.fromTo('.nm-art',{scale:1.035,y:12},{scale:1,y:0,ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom bottom',scrub:true}})
   gsap.fromTo('.nm-orbit',{rotation:-8},{rotation:0,ease:'power2.out',duration:1.2,scrollTrigger:{trigger:el,start:'top 78%',once:true}})
   gsap.fromTo('.nm-chip',{y:12},{y:0,duration:.8,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 78%',once:true}})
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="next-move" aria-labelledby="next-move-title">
  <div className="nm-art" aria-hidden="true"><img src="/art/next-move.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/></div>
  <div className="nm-top"><span>PTS COOPERATION / NEXT MOVE <i/></span><span className="nm-brand">PTS<span>.</span></span><span>СТРАТЕГІЯ — ДІЯ — РЕЗУЛЬТАТ</span></div>
  <div className="nm-copy"><div className="nm-index">[ 01 ] <i/></div><h2 id="next-move-title">ВАШ<br/>ХІД<span>.</span></h2><p>Починаємо з бізнес-цілей, тестуємо гіпотези<br className="nm-desktop-break"/> та масштабуємо те, що працює.</p><TransitionLink href="/about#contact" className="nm-cta">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink></div>
  <div className="nm-visual"><svg className="nm-orbit" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="279" stroke="currentColor" strokeWidth="1" strokeDasharray="246 24 163 41 214 28 180 40 340 477"/><path d="M300 10v20m-10-10h20M20 300h20m-10-10v20" stroke="currentColor"/></svg>
   <div className="nm-chip nm-strategy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true"><path d="M3 21v-8m5 8V9m5 12V3m5 18V12"/></svg>СТРАТЕГІЯ</div>
   <div className="nm-chip nm-action"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 3 14h8l-1 8L22 9h-9l2-7z"/></svg>ДІЯ</div>
   <div className="nm-chip nm-result"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 10a9 9 0 1 1-6-6m3 8a5 5 0 1 1-5-5m0 5L22 2m-5 0v5h5"/></svg>РЕЗУЛЬТАТ</div>
  </div>
 </section>
}
