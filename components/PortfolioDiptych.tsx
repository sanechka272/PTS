'use client'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'
const cases=[{slug:'the-camp',name:'The Camp'},{slug:'aqua-crystal',name:'Aqua Crystal'},{slug:'mk-invest',name:'MK-Invest'},{slug:'reset-clinic',name:'Reset Clinic'}]
export default function PortfolioDiptych(){
 const ref=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const mm=gsap.matchMedia()
  mm.add('(min-width:901px) and (prefers-reduced-motion: no-preference)',()=>{
   gsap.fromTo('.diptych-copy',{y:24,opacity:0},{y:0,opacity:1,duration:.8,stagger:.12,ease:'power3.out',scrollTrigger:{trigger:ref.current,start:'top 85%',once:true}})
   gsap.fromTo('.diptych-preview',{y:12,opacity:0},{y:0,opacity:1,duration:.65,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'.diptych-previews',start:'top 90%',once:true}})
  })
  return()=>mm.revert()
 },{scope:ref})
 return <section ref={ref} className="portfolio-diptych" aria-label="Портфоліо PTS">
  <div className="diptych-art" aria-hidden="true"><img src="/portfolio/diptych.webp" alt="" width={1728} height={864} loading="lazy" decoding="async"/></div>
  <div className="diptych-kicker"><span/>РЕАЛЬНІ ПРОЄКТИ.<br/>ВИМІРНИЙ РЕЗУЛЬТАТ.</div>
  <div className="diptych-copy diptych-cases">
   <TransitionLink href="/cases" className="diptych-heading"><h2>КЕЙСИ<span className="diptych-dot">.</span></h2><span aria-hidden="true" className="diptych-arrow">↗</span></TransitionLink>
   <p>Рекламні кампанії, які розвивають бізнес.</p>
  </div>
  <div className="diptych-previews">{cases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} aria-label={p.name} className="diptych-preview"><img src={'/portfolio/thumb-'+(i+1)+'.webp'} alt={p.name} width={204} height={168} loading="lazy"/><span>{p.name} ↗</span></TransitionLink>)}</div>
  <TransitionLink href="/cases" className="diptych-cta diptych-cta-cases">ПЕРЕГЛЯНУТИ<br/>УСІ КЕЙСИ <span>↗</span></TransitionLink>
  <div className="diptych-copy diptych-sites">
   <TransitionLink href="/sites" className="diptych-heading"><h2>НАШІ<br/>САЙТИ<span className="diptych-dot">.</span></h2><span aria-hidden="true" className="diptych-arrow">↗</span></TransitionLink>
   <p>Продуктові сайти, що конвертують.</p>
  </div>
  <TransitionLink href="/sites" className="diptych-cta diptych-cta-sites">ДИВИТИСЯ<br/>ПРОЄКТИ <span>↗</span></TransitionLink>
 </section>
}
