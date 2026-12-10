'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import type {CheckmateScene} from './checkmate-scene'
export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null),canvasHost=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const html=document.documentElement,el=root.current,host=canvasHost.current
  if(!el||!host||html.getAttribute('data-pts-intro')!=='pending')return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let alive=true,finished=false,started=false,watchdog=0,frame=0,wait=0,tl:gsap.core.Timeline|null=null,scene:CheckmateScene|null=null
  const finish=()=>{
   if(finished)return
   finished=true;clearTimeout(watchdog);clearTimeout(wait);tl?.kill();scene?.dispose();scene=null
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem('pts-intro-checkmate-v1','1')}catch{}
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(alive)ScrollTrigger.refresh()})
  }
  const skip=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()}
  const changed=()=>{if(media.matches)finish()}
  window.addEventListener('keydown',skip);media.addEventListener('change',changed)
  if(media.matches)finish()
  else{
   watchdog=window.setTimeout(finish,4600)
   const start=()=>{
    if(!alive||finished||started)return;started=true;clearTimeout(wait)
    const p={value:0}
    tl=gsap.timeline({onComplete:finish})
    tl.from('.cm-scene',{opacity:0,duration:.30,ease:'power2.out'},0)
     .from('.cm-board',{scale:1.045,duration:1.25,ease:'power2.out'},0)
     .from('.cm-meta',{opacity:0,y:8,duration:.35},.06)
     .to(p,{value:1,duration:1.42,ease:'none',onUpdate:()=>scene?.draw(p.value)},0)
     .fromTo('.cm-target',{opacity:0},{opacity:1,duration:.28,ease:'power2.out'},.18)
     .to('.cm-fallback-king',{xPercent:55,y:-35,rotation:5,duration:.40,ease:'power2.out'},.30)
     .to('.cm-fallback-king',{xPercent:105,y:0,rotation:0,duration:.37,ease:'power3.in'},.70)
     .fromTo('.cm-impact',{opacity:0,scale:.5},{opacity:.85,scale:1.10,duration:.12},.98)
     .to('.cm-impact',{opacity:0,scale:1.65,duration:.40,ease:'power2.out'},1.10)
     .call(()=>{void import('@/lib/sound').then(m=>{if(alive&&!finished)m.playEffect('checkmate')})},[],1.03)
     .fromTo('.cm-sweep',{xPercent:-125},{xPercent:125,duration:.65,ease:'power4.inOut'},1.13)
     .to('.cm-scene',{opacity:0,scale:1.035,duration:.36,ease:'power2.in'},1.30)
     .fromTo('.cm-logo-inner',{yPercent:110},{yPercent:0,duration:.53,ease:'expo.out'},1.49)
     .fromTo('.cm-dot',{scale:0},{scale:1,duration:.24,ease:'back.out(1.4)'},1.87)
     .fromTo('.cm-caption',{opacity:0,y:8},{opacity:1,y:0,duration:.28},1.83)
     .to('.cm-progress i',{scaleX:1,duration:2.10,ease:'none'},0)
     .to('.cm-logo,.cm-meta,.cm-bottom',{opacity:0,y:-15,duration:.25,ease:'power2.in'},2.27)
     .to(el,{clipPath:'inset(0 0 100% 0)',duration:.58,ease:'power4.inOut'},2.42)
   }
   const nav=navigator as Navigator&{deviceMemory?:number}
   const capable=window.matchMedia('(min-width:769px)').matches&&(nav.hardwareConcurrency||8)>4&&(nav.deviceMemory||8)>4
   if(capable){
    // Never hold the page for a WebGL chunk. The matching CSS/SVG scene is ready first.
    wait=window.setTimeout(start,450)
    void import('./checkmate-scene').then(m=>{
     if(!alive||finished||started)return
     try{scene=m.createCheckmateScene(host);el.dataset.checkmateWebgl='true'}catch{scene=null}
     start()
    }).catch(start)
   }else start()
  }
  return()=>{alive=false;clearTimeout(watchdog);clearTimeout(wait);cancelAnimationFrame(frame);tl?.kill();scene?.dispose();window.removeEventListener('keydown',skip);media.removeEventListener('change',changed)}
 },{scope:root})
 return <div ref={root} className="opening-intro pts-checkmate" aria-hidden="true" data-lenis-prevent>
  <div className="cm-scene">
   <div className="cm-architecture"/><div className="cm-haze"/>
   <div className="cm-fallback"><div className="cm-board"/><div className="cm-target"/><img className="cm-fallback-king" src="/art/checkmate-king.svg" alt=""/><img className="cm-pawn cm-pawn-left" src="/art/checkmate-king.svg" alt=""/><img className="cm-pawn cm-pawn-right" src="/art/checkmate-king.svg" alt=""/></div>
   <div ref={canvasHost} className="cm-webgl"/>
   <div className="cm-impact"/><div className="cm-vignette"/>
  </div>
  <div className="cm-meta"><span>PTS COOPERATION</span><span>01 / CHECKMATE</span></div>
  <div className="cm-sweep"/>
  <div className="cm-logo"><div className="cm-logo-mask"><div className="cm-logo-inner"><img src="/art/pts-official-logo.png" alt=""/><span className="cm-dot"/></div></div><span className="cm-caption">ЗРОБИМО НАСТУПНИЙ ХІД.</span></div>
  <div className="cm-bottom"><span>STRATEGY / ACTION / RESULT</span><div className="cm-progress"><i/></div><span>NEXT MOVE</span></div>
 </div>
}
