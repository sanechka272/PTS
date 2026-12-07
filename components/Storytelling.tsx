'use client'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'
const steps=[
 {number:'01',title:<>PERFORMANCE<br/>MARKETING</>,description:'Стратегія, запуск і масштабування рекламних кампаній, що приносять реальні результати.',image:'performance',href:'/cases',label:'Переглянути рекламні кейси'},
 {number:'02',title:<>ВЕБРОЗРОБКА</>,description:'Сайти, лендинги й e-commerce, які конвертують трафік у клієнтів.',image:'web',href:'/sites',label:'Переглянути розроблені сайти'},
 {number:'03',title:<>КРЕАТИВ<br/>ТА ДИЗАЙН</>,description:'Візуальні рішення, що привертають увагу, формують бренд і продають.',image:'creative',href:'/about#contact',label:'Обговорити креатив і дизайн'},
 {number:'04',title:<>АНАЛІТИКА<br/>Й ОПТИМІЗАЦІЯ</>,description:'Глибокий аналіз, постійні тести та покращення, щоб ріст був стабільним і керованим.',image:'analytics',href:'/about#contact',label:'Обговорити аналітику й оптимізацію'}
]

export default function Storytelling(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const q=gsap.utils.selector(el)
  const mm=gsap.matchMedia()
  mm.add('(min-width:1101px) and (prefers-reduced-motion: no-preference)',()=>{
   const cards=q('.approach-panel')
   const route=el.querySelector<SVGPathElement>('.approach-route-live')
   const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top 78%',end:'bottom 85%',scrub:true,invalidateOnRefresh:true}})
   if(route){
    const length=route.getTotalLength()
    tl.fromTo(route,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,duration:4,ease:'none'},0)
   }
   cards.forEach((card,i)=>{
    tl.fromTo(card,{y:26,opacity:.36},{y:0,opacity:1,duration:1.05,ease:'power2.out'},i*.82)
    tl.fromTo(card.querySelectorAll('.approach-panel-content'),{opacity:.15,y:9},{opacity:1,y:0,duration:.8,ease:'power2.out'},i*.82+.14)
   })
   tl.fromTo(q('.approach-point'),{scale:.55,opacity:.15},{scale:1,opacity:1,duration:.55,stagger:.82,ease:'power2.out'},.5)
  })
  mm.add('(max-width:1100px) and (prefers-reduced-motion: no-preference)',()=>{
   q('.approach-panel').forEach(card=>{
    gsap.fromTo(card,{y:20,opacity:.65},{y:0,opacity:1,duration:.65,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 92%',once:true}})
   })
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="approach-cinema" aria-labelledby="story-heading">
  <div className="approach-art" aria-hidden="true"><img src="/story/approach-backdrop.webp" alt="" width={1210} height={852} loading="lazy" decoding="async"/></div>
  <div className="approach-intro">
   <p className="approach-kicker"><span aria-hidden="true"/>НАШ ПІДХІД</p>
   <h2 id="story-heading">НЕ ПРОСТО<br/>РЕКЛАМА<span className="dot">.</span></h2>
   <p className="approach-description">Будуємо повну digital-систему та ведемо бізнес до масштабування: від стратегії до стабільного потоку клієнтів.</p>
   <TransitionLink href="/about#contact" className="approach-cta">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
  </div>
  <svg className="approach-route" viewBox="0 0 605 426" preserveAspectRatio="none" aria-hidden="true">
   <path className="approach-route-live" d="M240 384 C280 380 305 382 331 378 S395 364 425 349 S500 343 537 314 S565 307 578 306"/>
   {[[252,381],[331,378],[425,349],[537,314]].map(([x,y],i)=><circle key={i} className="approach-point" cx={x} cy={y} r="4.2"/>)}
  </svg>
  <ol className="approach-panels">
   {steps.map((step,i)=><li key={step.number} className={'approach-panel approach-panel-'+(i+1)}>
    <TransitionLink href={step.href} className="approach-card" aria-label={step.label} aria-describedby={'approach-detail-'+step.number}>
     <div className="approach-panel-content">
      <span className="approach-number">{step.number}</span>
      <h3>{step.title}</h3>
      <div className={'approach-icon approach-icon-'+(i+1)} aria-hidden="true"/>
      <p className="approach-detail" id={'approach-detail-'+step.number}>{step.description}</p>
     </div>
    </TransitionLink>
   </li>)}
  </ol>
 </section>
}
