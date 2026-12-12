'use client'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import ArrowIcon from '@/components/ArrowIcon'
export default function AboutExperience(){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.timeline({defaults:{ease:'power3.out'}}).from('.pa-kicker,.pa-copy h1>span,.pa-description,.pa-actions',{y:20,opacity:0,stagger:.11,duration:.75}).fromTo('.pa-david',{x:20},{x:0,duration:1.1,clearProps:'transform'},0).from('.pa-neon',{scale:.96,opacity:0,duration:1.4},.1).from('.pa-glass-plane',{y:24,opacity:0,stagger:.13,duration:.9},.35);const depth=gsap.matchMedia();depth.add('(min-width: 769px)',()=>{gsap.to('.pa-david',{y:22,ease:'none',scrollTrigger:{trigger:root.current,start:'top top',end:'bottom top',scrub:.8}})});return()=>depth.revert()});return()=>mm.revert()},{scope:root})
 return <section ref={root} className="pts-about-experience pa-david-hero" aria-labelledby="pts-about-heading">
 <div className="pa-david-stage" aria-hidden="true"><div className="pa-neon"/><div className="pa-david"><img src="/story/about-david-concept.webp" onError={e=>{if(!e.currentTarget.dataset.fallback){e.currentTarget.dataset.fallback="1";e.currentTarget.src="/art/pts-new-hero-art.webp"}}} alt="" fetchPriority="high" decoding="sync"/></div><div className="pa-marble"/><div className="pa-glass-plane pa-glass-left"/><div className="pa-glass-plane pa-glass-right"/><div className="pa-floor-glow"/><div className="pa-sweep"/></div>
 
 <div className="pa-copy"><p className="pa-kicker"><i/>ПРО PTS COOPERATION</p><h1 id="pts-about-heading"><span>СТРАТЕГІЧНЕ</span><span>МИСЛЕННЯ.</span><span className="pa-red">СИСТЕМНІ РІШЕННЯ.</span></h1><p className="pa-description">PTS Cooperation — незалежна digital-команда повного циклу. Ми об'єднуємо експертизу в маркетингу, веброзробці, дизайні та аналітиці, створюючи комплексні рішення для розвитку й масштабування бізнесу.</p><div className="pa-actions" id="contact"><a className="pa-primary" href="https://t.me/pts_leadmanager" target="_blank" rel="noopener noreferrer">ОБГОВОРИТИ СПІВПРАЦЮ <ArrowIcon/></a></div></div>
 </section>
}
