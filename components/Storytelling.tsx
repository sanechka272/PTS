'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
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
   const cards=Array.from(el.querySelectorAll<HTMLElement>('.approach-panel'))
   const icons=Array.from(el.querySelectorAll<HTMLElement>('.approach-icon'))
   const path=el.querySelector<SVGPathElement>('.approach-route-live')
   const marker=el.querySelector<SVGCircleElement>('.approach-tracer')
   const length=path?.getTotalLength()??0
   const points=path?Array.from({length:121},(_,i)=>path.getPointAtLength(length*i/120)):[]
   const moveX=marker?gsap.quickSetter(marker,'x'):null
   const moveY=marker?gsap.quickSetter(marker,'y'):null
   const place=(p:number)=>{
    if(!points.length)return
    const j=Math.min(119,Math.max(0,Math.floor(p*120))),t=p*120-j
    const a=points[j],b=points[j+1]
    moveX?.(a.x+(b.x-a.x)*t);moveY?.(a.y+(b.y-a.y)*t)
   }
   const entrance=gsap.timeline({paused:true})
   entrance.fromTo(cards,{y:64,scale:.92,rotationY:-12,opacity:.18},{y:0,scale:1,rotationY:0,opacity:1,duration:.85,stagger:.28,ease:'power3.out'},0)
   entrance.fromTo(icons,{y:18,scale:.84,opacity:.3},{y:0,scale:1,opacity:1,duration:.72,stagger:.28,ease:'back.out(1.2)'},.24)
   const travel={p:0}
   if(marker){
    place(0)
    entrance.fromTo(marker,{opacity:0},{opacity:1,duration:.2},.22)
    entrance.to(travel,{p:1,duration:1.85,ease:'power1.inOut',onUpdate:()=>place(travel.p)},.25)
    entrance.to(marker,{opacity:0,duration:.2},2.1)
   }
   const ambient=gsap.timeline({paused:true,repeat:-1,repeatDelay:1.1})
   cards.forEach((card,i)=>{
    const shine=card.querySelector('.approach-shine')
    const icon=icons[i]
    if(shine){
     ambient.fromTo(shine,{xPercent:-150,opacity:0},{xPercent:150,opacity:.8,duration:.7,ease:'power1.inOut'},i*.65)
     ambient.to(shine,{opacity:0,duration:.18},i*.65+.7)
    }
    if(icon)ambient.to(icon,{y:-8,scale:1.045,duration:.34,ease:'sine.inOut',yoyo:true,repeat:1},i*.65)
   })
   if(marker){
    const loop={p:0}
    ambient.set(marker,{opacity:0},0).set(loop,{p:0},0).to(marker,{opacity:1,duration:.18},.05)
    ambient.to(loop,{p:1,duration:2.55,ease:'none',onUpdate:()=>place(loop.p)},.05)
    ambient.to(marker,{opacity:0,duration:.2},2.6)
   }
   let visible=false
   const sync=()=>{
    if(!visible||document.hidden){entrance.pause();ambient.pause();return}
    if(entrance.progress()<1)entrance.play()
    else ambient.play()
   }
   entrance.eventCallback('onComplete',sync)
   const trigger=ScrollTrigger.create({trigger:cards[0]??el,start:'top 92%',endTrigger:el,end:'bottom 10%',onToggle:self=>{visible=self.isActive;sync()},onRefresh:self=>{visible=self.isActive;sync()},onLeaveBack:()=>{ambient.pause(0);entrance.pause(0)}})
   if(trigger.progress===1)entrance.progress(1).pause()
   visible=trigger.isActive;sync()
   document.addEventListener('visibilitychange',sync)
   return()=>{document.removeEventListener('visibilitychange',sync);trigger.kill();entrance.kill();ambient.kill()}
  })
  mm.add('(max-width:1100px) and (prefers-reduced-motion: no-preference)',()=>{
   q('.approach-panel').forEach(card=>{
    gsap.fromTo(card,{y:42,opacity:.35,scale:.95},{y:0,opacity:1,scale:1,duration:.75,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 90%',once:true}})
   })
  })
  return()=>mm.revert()
 },{scope:root})
 return <section id="home-approach" ref={root} className="approach-cinema" aria-labelledby="story-heading">
  <div className="approach-art" aria-hidden="true"><img src="/story/approach-backdrop.webp" alt="" width={1210} height={852} loading="lazy" decoding="async"/></div>
  <div className="approach-intro">
   <p className="approach-kicker"><span aria-hidden="true"/>НАШ ПІДХІД</p>
   <h2 id="story-heading">НЕ ПРОСТО<br/>РЕКЛАМА<span className="dot">.</span></h2>
   <p className="approach-description">Будуємо повну digital-систему та ведемо бізнес до масштабування: від стратегії до стабільного потоку клієнтів.</p>
   <TransitionLink href="/about#contact" className="approach-cta">ОБГОВОРИТИ ПРОЄКТ <span aria-hidden="true">↗</span></TransitionLink>
  </div>
  <svg className="approach-route" viewBox="0 0 605 426" preserveAspectRatio="none" aria-hidden="true">
   <path className="approach-route-live" d="M240 384 C280 380 305 382 331 378 S395 364 425 349 S500 343 537 314 S565 307 578 306"/>
   <circle className="approach-tracer" cx="0" cy="0" r="3.7"/>
  </svg>
  <ol className="approach-panels">
   {steps.map((step,i)=><li key={step.number} className={'approach-panel approach-panel-'+(i+1)}>
    <TransitionLink href={step.href} className="approach-card" aria-label={step.label} aria-describedby={'approach-detail-'+step.number}>
     <span className="approach-shine" aria-hidden="true"/><div className="approach-panel-content">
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
