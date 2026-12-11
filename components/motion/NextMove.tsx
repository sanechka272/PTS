'use client'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

export default function NextMove(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width: 769px)'},context=>{
   if(!context.conditions?.motion)return
   const desktop=Boolean(context.conditions.desktop)
   const reveal=gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:el,start:'top 88%',once:true}})
   reveal.from('.nm-top > span',{y:12,opacity:.15,duration:.55,stagger:.09},0)
    .from('.nm-index',{x:-18,opacity:.1,duration:.6},.1)
    .from('.nm-index i',{scaleX:0,transformOrigin:'left center',duration:.7},.18)
    .from('.nm-line-inner',{yPercent:108,duration:.92,stagger:.13},.18)
    .from('.nm-period',{scale:0,transformOrigin:'center bottom',duration:.4,ease:'back.out(1.7)'},.83)
    .from('.nm-copy p',{y:22,opacity:0,duration:.65},.54)
    .from('.nm-cta',{y:18,opacity:0,duration:.65},.7)
   const visual=el.querySelector('.nm-visual')
   if(visual){
    const scene=gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:desktop?el:visual,start:'top 86%',once:true}})
    scene.from('.nm-bg-layer',{opacity:.55,scale:1.025,duration:1.2},0)
     .from('.nm-king-layer',{y:desktop?74:38,x:desktop?-18:0,rotation:-5,scale:.92,opacity:.04,transformOrigin:'67% 55%',duration:1.45,ease:'power4.out'},.07)
     .from('.nm-cloth-layer',{y:desktop?34:20,opacity:.2,duration:1.2},.18)
     .from('.nm-orbit',{rotation:-24,opacity:0,duration:1.3},.28)
     .from('.nm-orbit circle:not(.nm-orbit-spark)',{strokeDashoffset:120,duration:1.5},.35)
     .from('.nm-chip',{y:22,scale:.84,opacity:0,duration:.62,stagger:.17,ease:'back.out(1.35)'},.68)
     .to('.nm-chip',{keyframes:[{filter:'brightness(1.35)',duration:.22},{filter:'brightness(1)',duration:.45}],stagger:.16},1.15)
   }
   if(desktop){
    // Independent parallax, no rotation of the whole section or movement of the copy.
    const travel=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1.2,invalidateOnRefresh:true}})
    travel.fromTo('.nm-art',{scale:1.01},{scale:1.045,y:-9},0)
     .fromTo('.nm-visual',{y:7},{y:-7},0)
    const cycle=gsap.timeline({paused:true,repeat:-1,repeatDelay:1.4})
    cycle.to('.nm-orbit-spark',{attr:{strokeDashoffset:-1},duration:3.4,ease:'none'},0)
     .to('.nm-strategy',{boxShadow:'0 0 26px #ef171773,inset 0 0 12px #ff544f45',duration:.42,yoyo:true,repeat:1},.1)
     .to('.nm-action',{boxShadow:'0 0 26px #ef171773,inset 0 0 12px #ff544f45',duration:.42,yoyo:true,repeat:1},1.15)
     .to('.nm-result',{boxShadow:'0 0 26px #ef171773,inset 0 0 12px #ff544f45',duration:.42,yoyo:true,repeat:1},2.2)
    gsap.to({}, {scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',onEnter:()=>cycle.play(),onEnterBack:()=>cycle.play(),onLeave:()=>cycle.pause(),onLeaveBack:()=>cycle.pause()}})
    return()=>cycle.kill()
   }
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="next-move" aria-labelledby="next-move-title">
  <div className="nm-art" aria-hidden="true"><img className="nm-bg-layer" src="/art/next-move-bg.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/><img className="nm-king-layer" src="/art/next-move-king.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/><img className="nm-cloth-layer" src="/art/next-move-cloth.svg" alt="" width={1694} height={617} loading="lazy" decoding="async"/></div>
  <div className="nm-top"><span>PTS COOPERATION / NEXT MOVE <i/></span><span className="nm-brand">PTS<span>.</span></span><span>СТРАТЕГІЯ — ДІЯ — РЕЗУЛЬТАТ</span></div>
  <div className="nm-copy"><div className="nm-index">[ 01 ] <i/></div><h2 id="next-move-title"><span className="nm-line"><span className="nm-line-inner">ВАШ</span></span><span className="nm-line"><span className="nm-line-inner">ХІД<span className="nm-period">.</span></span></span></h2><p>Починаємо з бізнес-цілей, тестуємо гіпотези<br className="nm-desktop-break"/> та масштабуємо те, що працює.</p><TransitionLink href="/about#contact" className="nm-cta">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink></div>
  <div className="nm-visual"><svg className="nm-orbit" viewBox="0 0 600 600" fill="none" aria-hidden="true"><circle cx="300" cy="300" r="279" stroke="currentColor" strokeWidth="1" strokeDasharray="246 24 163 41 214 28 180 40 340 477"/><circle className="nm-orbit-spark" cx="300" cy="300" r="279" pathLength="1" stroke="#ff5a47" strokeWidth="2.5" strokeLinecap="round" strokeDasharray=".075 .925"/><path d="M300 10v20m-10-10h20M20 300h20m-10-10v20" stroke="currentColor"/></svg>
   <div className="nm-chip nm-strategy"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" aria-hidden="true"><path d="M3 21v-8m5 8V9m5 12V3m5 18V12"/></svg>СТРАТЕГІЯ</div>
   <div className="nm-chip nm-action"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2 3 14h8l-1 8L22 9h-9l2-7z"/></svg>ДІЯ</div>
   <div className="nm-chip nm-result"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M20 10a9 9 0 1 1-6-6m3 8a5 5 0 1 1-5-5m0 5L22 2m-5 0v5h5"/></svg>РЕЗУЛЬТАТ</div>
  </div>
 </section>
}
