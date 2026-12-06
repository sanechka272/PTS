'use client'
import {useCallback,useRef,useState,type ReactNode} from 'react'
import dynamic from 'next/dynamic'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import type {ChessTimeline} from './ChessCinematic'
const ChessCinematic=dynamic(()=>import('./ChessCinematic'),{ssr:false})

export default function HomeHero({children}:{children:ReactNode}){
 const root=useRef<HTMLElement>(null),viewport=useRef<HTMLDivElement>(null),brand=useRef<HTMLDivElement>(null)
 const motion=useRef<ChessTimeline>({progress:0})
 const [enabled,setEnabled]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const onReady=useCallback(()=>setReady(true),[])
 const onFailure=useCallback(()=>{setFailed(true);setReady(false)},[])
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   let alive=true
   const begin=()=>{if(alive&&!document.documentElement.hasAttribute('data-pts-intro'))setEnabled(true)}
   const observer=new MutationObserver(begin)
   observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-pts-intro']})
   begin()
   return()=>{alive=false;observer.disconnect();setEnabled(false);setReady(false)}
  })
  return()=>mm.revert()
 },{scope:root})
 useGSAP(()=>{
  if(!ready||failed||!root.current||!viewport.current)return
  const el=root.current,view=viewport.current
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   el.classList.add('cinematic-ready')
   const state={p:0}
   const logo=brand.current
   const copy=view.querySelector('.hero-copy')
   const setCopy=copy?gsap.quickSetter(copy,'opacity'):null
   const setLogo=logo?gsap.quickSetter(logo,'opacity'):null
   const setLogoScale=logo?gsap.quickSetter(logo,'scale'):null
   const paint=()=>{
    const p=gsap.utils.clamp(0,1,state.p)
    motion.current.progress=p
    motion.current.invalidate?.()
    const fade=gsap.utils.clamp(0,1,(p-.67)/.12)
    const reveal=gsap.utils.clamp(0,1,(p-.87)/.11)
    const smooth=reveal*reveal*(3-2*reveal)
    setCopy?.(1-fade*fade*(3-2*fade))
    if(copy instanceof HTMLElement){copy.inert=fade>.95;copy.style.pointerEvents=fade>.95?'none':''}
    setLogo?.(smooth)
    setLogoScale?.(.97+.03*smooth)
    view.style.setProperty('--cinematic-progress',String(p))
    view.style.setProperty('--cinematic-finale',String(smooth))
    if(logo)logo.style.visibility=smooth>.001?'visible':'hidden'
   }
   const tween=gsap.to(state,{p:1,ease:'none',onUpdate:paint,scrollTrigger:{trigger:el,start:'top top',end:'bottom bottom',scrub:true,invalidateOnRefresh:true}})
   const frame=requestAnimationFrame(()=>{ScrollTrigger.refresh();paint()})
   let alive=true
   document.fonts.ready.then(()=>{if(alive)ScrollTrigger.refresh()})
   return()=>{alive=false;cancelAnimationFrame(frame);tween.scrollTrigger?.kill();tween.kill();el.classList.remove('cinematic-ready');motion.current.progress=0;motion.current.invalidate?.();if(copy instanceof HTMLElement){copy.style.opacity='';copy.style.pointerEvents='';copy.inert=false};if(logo){logo.style.opacity='';logo.style.visibility='';logo.style.transform=''}view.style.removeProperty('--cinematic-progress');view.style.removeProperty('--cinematic-finale')}
  })
  return()=>mm.revert()
 },{scope:root,dependencies:[ready,failed],revertOnUpdate:true})
 return <section ref={root} className="cinematic-hero">
  <div ref={viewport} className="hero cinematic-viewport">
   <div className="cinematic-art" aria-hidden="true">
    <div className={'cinematic-poster'+(ready?' is-ready':'')}>
     <img className="cinematic-poster-king" src="/art/king.svg" alt="" fetchPriority="high"/>
    </div>
    {enabled&&!failed&&<div className={'cinematic-webgl'+(ready?' is-ready':'')}><ChessCinematic motion={motion} onReady={onReady} onFailure={onFailure}/></div>}
   </div>
   <div className="cinematic-shade" aria-hidden="true"/>
   <div className="hero-copy cinematic-copy">{children}</div>
   <div ref={brand} className="cinematic-brand" aria-hidden="true"><img src="/intro/logo-mark.svg" alt=""/></div>
   <div className="cinematic-meter" aria-hidden="true"><span>01 — THE DECISIVE MOVE</span><i><b/></i></div>
  </div>
 </section>
}
