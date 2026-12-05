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
const line='M 660 699 C 750 716 836 716 882 710 S 990 699 1040 652 S 1115 619 1158 610 S 1295 603 1330 568 S 1390 546 1406 534 S 1530 526 1575 483 S 1638 435 1688 422 S 1760 408 1812 412'
const nodes=[[882,710],[1158,610],[1406,534],[1688,422]]
export default function Storytelling(){
 const ref=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const mm=gsap.matchMedia()
  mm.add('(min-width:1101px) and (prefers-reduced-motion: no-preference)',()=>{
   const scope=ref.current!
   const route=scope.querySelector<SVGPathElement>('.story-route-live')
   if(route){
    const length=route.getTotalLength()
    gsap.set(route,{strokeDasharray:length,strokeDashoffset:length})
    gsap.to(route,{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:scope,start:'top 80%',end:'bottom 30%',scrub:.5}})
   }
   gsap.fromTo('.story-intro',{y:28,opacity:0},{y:0,opacity:1,duration:.9,ease:'expo.out',scrollTrigger:{trigger:scope,start:'top 88%',once:true}})
   gsap.fromTo('.story-step',{y:45,opacity:0},{y:0,opacity:1,duration:.9,stagger:.14,ease:'power3.out',scrollTrigger:{trigger:scope,start:'top 76%',once:true}})
   gsap.fromTo('.story-node',{scale:0,transformOrigin:'center'},{scale:1,duration:.55,stagger:.16,ease:'back.out(1.7)',scrollTrigger:{trigger:scope,start:'top 65%',once:true}})
  })
  mm.add('(max-width:1100px) and (prefers-reduced-motion: no-preference)',()=>{
   gsap.utils.toArray<HTMLElement>('.story-step').forEach(step=>{
    gsap.fromTo(step,{opacity:0,y:32},{opacity:1,y:0,duration:.8,ease:'power3.out',scrollTrigger:{trigger:step,start:'top 90%',once:true}})
   })
  })
  return()=>mm.revert()
 },{scope:ref})
 return <section ref={ref} className="story-section" aria-labelledby="story-heading">
   <div className="story-scene" aria-hidden="true">
     <picture><source media="(max-width:1100px)" srcSet="/story/mobile.webp"/><img src="/story/backdrop.webp" alt="" loading="lazy" decoding="async" width={1918} height={788}/></picture>
   </div>
   <div className="story-intro">
     <p className="story-eyebrow"><span/>НАШ ПІДХІД</p>
     <h2 id="story-heading">НЕ ПРОСТО<br/>РЕКЛАМА<span className="dot">.</span></h2>
     <p className="story-description">Будуємо повну digital-систему та ведемо бізнес до масштабування: від стратегії до стабільного потоку клієнтів.</p>
   </div>
   <svg className="story-route" viewBox="0 0 1918 788" preserveAspectRatio="none" aria-hidden="true">
     <path className="story-route-base" d={line}/>
     <path className="story-route-live" d={line}/>
     {nodes.map(([x,y],i)=><g key={i} className="story-node"><circle cx={x} cy={y} r="13" fill="#ef281c"/><circle cx={x} cy={y} r="5.5" fill="#f4ebdc"/></g>)}
   </svg>
   <ol className="story-steps">{steps.map((step,i)=><li key={step.number} className={'story-step story-step-'+(i+1)}>
     <TransitionLink href={step.href} className="story-card" aria-label={step.label}>
       <div className="story-card-top"><span>{step.number}</span><span className="story-arrow" aria-hidden="true">↗</span></div>
       <h3>{step.title}</h3>
       <div className="story-card-art"><img src={'/story/'+step.image+'.webp'} alt="" loading="lazy" decoding="async"/></div>
       <p>{step.description}</p>
     </TransitionLink>
   </li>)}</ol>
 </section>
}
