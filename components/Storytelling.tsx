'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'
import './storytelling-light.css'
const steps=[
 {number:'01',title:<>PERFORMANCE<br/>MARKETING</>,description:'Розробляємо стратегії залучення клієнтів та управляємо рекламними й пошуковими каналами. Meta Ads, Google Ads, SEO та GEO з фокусом на прибутковість бізнесу.',image:'performance',href:'/cases',label:'Переглянути рекламні кейси'},
 {number:'02',title:<>ВЕБРОЗРОБКА</>,description:'Створюємо корпоративні сайти, лендинги, інтернет-магазини, квізи та воронки продажів. Розробляємо digital-продукти, орієнтовані на конверсію та бізнес-результат.',image:'web',href:'/sites',label:'Переглянути розроблені сайти'},
 {number:'03',title:<>КРЕАТИВ<br/>ТА ДИЗАЙН</>,description:'Розробляємо візуальні концепції, рекламні креативи та digital-дизайн, які формують сприйняття бренду, виділяють бізнес серед конкурентів і стимулюють продажі.',image:'creative',href:'/about#contact',label:'Обговорити креатив і дизайн'},
 {number:'04',title:<>АНАЛІТИКА ТА<br/>МАСШТАБУВАННЯ</>,description:'Впроваджуємо наскрізну аналітику, контролюємо ефективність каналів залучення, оптимізуємо конверсії та масштабуємо бізнес на основі реальних даних.',image:'analytics',href:'/about#contact',label:'Обговорити аналітику й оптимізацію'}
]

export default function Storytelling(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add({motion:'(prefers-reduced-motion: no-preference)',desktop:'(min-width: 1001px)'},context=>{
   if(!context.conditions?.motion)return
   const desktop=Boolean(context.conditions.desktop)
   const intro=gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:el,start:'top 85%',once:true}})
   intro.from('.al-masthead > *',{y:10,opacity:.25,stagger:.09,duration:.5},0)
    .from('.al-kicker',{x:-18,opacity:.2,duration:.55},.08)
    .from('.al-line-inner',{yPercent:110,stagger:.12,duration:.85},.12)
    .from('.al-description,.al-cta',{y:20,opacity:0,stagger:.14,duration:.65},.38)
   const stage=el.querySelector('.al-stage')
   if(stage){
    const scene=gsap.timeline({defaults:{ease:'power3.out'},scrollTrigger:{trigger:desktop?el:stage,start:'top 88%',once:true}})
    scene.from('.al-disc',{scale:.78,opacity:.12,duration:1.25},0)
     .from('.al-stone',{y:34,opacity:.2,duration:1.1},.12)
     .from('.al-bust',{y:38,scale:.97,opacity:.1,duration:1.35},.16)
     .from('.al-orbit path:not(.al-orbit-spark)',{strokeDashoffset:1,opacity:.15,duration:1.45,ease:'power2.inOut'},.32)
   }
   if(desktop){
    gsap.from('.al-service',{y:45,opacity:.2,scale:.975,stagger:.12,duration:.8,ease:'power3.out',scrollTrigger:{trigger:'.al-services',start:'top 90%',once:true}})
    gsap.from('.al-object',{y:12,scale:.94,clearProps:'transform',stagger:.12,duration:.85,ease:'power3.out',scrollTrigger:{trigger:'.al-services',start:'top 88%',once:true}})
    // Each visual plane has its own scroll depth; the text and service links stay fixed.
    const depth=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1.15,invalidateOnRefresh:true}})
    depth.fromTo('.al-bust img',{yPercent:1.4,scale:1.015},{yPercent:-1.6,scale:1.045},0)
     .fromTo('.al-disc',{xPercent:-2},{xPercent:2},0)
     .fromTo('.al-stone-back img',{xPercent:-1.2,yPercent:1},{xPercent:1,yPercent:-1.2},0)
     .fromTo('.al-stone-front img',{xPercent:1.2,yPercent:1.5},{xPercent:-1.4,yPercent:-1.3},0)
    // The red glow and moving light are active only while this section is onscreen.
    const light=gsap.timeline({paused:true,repeat:-1,yoyo:true,defaults:{ease:'sine.inOut'}})
    light.to('.al-orbit',{opacity:.58,duration:1.8},0).to('.al-crack',{opacity:.48,duration:1.8},0)
    const pulse=gsap.timeline({paused:true,repeat:-1})
    pulse.to('.al-orbit-spark',{attr:{strokeDashoffset:-1},duration:3.1,ease:'none'})
    gsap.set('.al-orbit-spark',{attr:{strokeDashoffset:0}})
    gsap.to({}, {scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',onEnter:()=>{light.play();pulse.play()},onEnterBack:()=>{light.play();pulse.play()},onLeave:()=>{light.pause();pulse.pause()},onLeaveBack:()=>{light.pause();pulse.pause()}}})
    return()=>{light.kill();pulse.kill()}
   }else{
    el.querySelectorAll('.al-service').forEach(card=>gsap.from(card,{y:24,opacity:.25,duration:.65,ease:'power3.out',scrollTrigger:{trigger:card,start:'top 92%',once:true}}))
   }
  })
  return()=>mm.revert()
 },{scope:root})
 return <section id="home-approach" ref={root} className="approach-light" aria-labelledby="story-heading">
  <div className="al-stage" aria-hidden="true">
   <div className="al-disc"/>
   <div className="al-stone al-stone-back"><img src="/story/light-stone-back.svg" alt="" width={1694} height={864} loading="lazy" decoding="async"/></div>
   <div className="al-bust"><img src="/story/approach-backdrop.webp" alt="" width={1210} height={852} loading="lazy" decoding="async"/></div>
   <svg className="al-crack" viewBox="0 0 1694 864" fill="none" aria-hidden="true"><path d="M1120 65l-14 55 5 23-26 25 8 32-24 24-8 36-30 35 4 35-26 24" stroke="#c80808" strokeWidth="2"/><path d="M1090 194l-25 3-18 18m23 44 23 8 16-9" stroke="#ee2420" strokeWidth="1.4"/></svg>
   <svg className="al-orbit" viewBox="0 0 1694 864" fill="none"><path pathLength="1" strokeDasharray="1" d="M1392 253C1560 227 1519 300 1414 366C1250 469 844 561 730 482C615 403 886 288 1000 266" stroke="#fff5ef" strokeWidth="2.5"/><path className="al-orbit-spark" pathLength="1" strokeDasharray=".09 .91" strokeDashoffset="0" d="M1392 253C1560 227 1519 300 1414 366C1250 469 844 561 730 482C615 403 886 288 1000 266" stroke="#fff" strokeWidth="4" strokeLinecap="round"/></svg>
   <div className="al-stone al-stone-front"><img src="/story/light-stone-front.svg" alt="" width={1694} height={864} loading="lazy" decoding="async"/></div>
  </div>
  <div className="al-masthead"><span>PTS COOPERATION <i/> NEXT MOVE</span><span className="al-brand">PTS<b>.</b></span><span>СТРАТЕГІЯ — ДІЯ — РЕЗУЛЬТАТ</span></div>
  <div className="al-intro">
   <p className="al-kicker"><b>[ 02 ]</b> НАШ ПІДХІД <i/></p>
   <h2 id="story-heading"><span className="al-line"><span className="al-line-inner">АРХІТЕКТУРА</span></span><span className="al-line al-red"><span className="al-line-inner">ЗРОСТАННЯ</span></span><span className="al-line al-red"><span className="al-line-inner">БІЗНЕСУ</span></span></h2>
   <p className="al-description">Створюємо комплексну digital-інфраструктуру бізнесу, об'єднуючи стратегію, технології, маркетинг та аналітику. Від розробки до системного залучення клієнтів і масштабування продажів.</p>
   <TransitionLink href="/about#contact" className="al-cta">ОТРИМАТИ КОНСУЛЬТАЦІЮ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
  </div>
  <ol className="al-services">
   {steps.map((step,i)=><li key={step.number} className={'al-service al-service-'+(i+1)}>
    <TransitionLink href={step.href} className="al-card" aria-label={step.label} aria-describedby={'approach-detail-'+step.number}>
     <span className="al-card-shine" aria-hidden="true"/>
     <span className="al-number">[ {step.number} ]</span>
     <h3>{step.title}</h3>
     <p className="al-detail" id={'approach-detail-'+step.number}>{step.description}</p>
     <div className="al-card-foot">
      <span className="al-card-arrow" aria-hidden="true"><ArrowIcon/></span>
      <div className={'al-object al-object-'+(i+1)} aria-hidden="true">{i===2?<img src="/story/light-crystal.svg" alt="" width={320} height={280} loading="lazy" decoding="async"/>:null}</div>
     </div>
    </TransitionLink>
   </li>)}
  </ol>
 </section>
}
