'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {MOTION} from '@/lib/motion'
export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const html=document.documentElement,el=root.current
  if(!el||html.getAttribute('data-pts-intro')!=='pending')return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let alive=true,finished=false,watchdog=0,waitTimer=0,frame=0,tl:gsap.core.Timeline|null=null,exit:gsap.core.Timeline|null=null
  const controller=new AbortController()
  const finish=()=>{
   if(finished)return
   finished=true;clearTimeout(watchdog);clearTimeout(waitTimer);controller.abort();tl?.kill();exit?.kill()
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem('pts-intro-v3','1')}catch{}
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(alive)ScrollTrigger.refresh()})
  }
  const skip=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()}
  const changed=()=>{if(media.matches)finish()}
  window.addEventListener('keydown',skip);media.addEventListener('change',changed)
  if(media.matches)finish()
  else{
   watchdog=window.setTimeout(finish,MOTION.deadline)
   const assets:Promise<unknown>[]=[]
   const logo=new Image();logo.src='/art/pts-official-logo.png';assets.push(logo.decode().catch(()=>{}))
   if(window.location.pathname==='/sites'){
    Array.from(document.querySelectorAll<HTMLImageElement>('.ref-orbit-card img')).slice(0,5).forEach(img=>assets.push(img.decode().catch(()=>{})))
   }
   const ready=Promise.race([Promise.allSettled(assets),new Promise<void>(resolve=>{waitTimer=window.setTimeout(resolve,MOTION.textureWait)})])
   tl=gsap.timeline()
   tl.from('.pts-move-grid',{opacity:0,scale:1.12,duration:.65,ease:'power3.out'},0)
    .from('.pts-move-coordinate',{y:12,opacity:0,stagger:.045,duration:.4},.05)
    .fromTo('.pts-move-tile',{xPercent:-100,opacity:0},{xPercent:0,opacity:1,duration:.52,ease:'power4.out'},.08)
    .from('.pts-move-logo',{yPercent:105,duration:.62,ease:'expo.out'},.24)
    .from('.pts-move-dot',{scale:0,duration:.26,ease:'back.out(1.7)'},.62)
    .from('.pts-move-tag',{y:10,opacity:0,duration:.36},.5)
    .fromTo('.pts-move-progress i',{scaleX:0},{scaleX:.84,duration:1.1,ease:'power2.out'},.12)
   const exitWhenReady=()=>{
    if(!alive||finished||exit)return
    clearTimeout(waitTimer)
    exit=gsap.timeline({onComplete:finish})
    exit.to('.pts-move-progress i',{scaleX:1,duration:.18})
     .to('.pts-move-logo,.pts-move-tag',{y:-18,opacity:0,duration:.24,ease:'power2.in'},.12)
     .to(el,{clipPath:'inset(0 0 100% 0)',duration:.62,ease:'power4.inOut'},.22)
     .set(el,{visibility:'hidden'})
   }
   ready.then(()=>{if(!alive||finished)return;if(tl?.isActive())tl.eventCallback('onComplete',exitWhenReady);else exitWhenReady()})
  }
  return()=>{alive=false;controller.abort();clearTimeout(watchdog);clearTimeout(waitTimer);cancelAnimationFrame(frame);tl?.kill();exit?.kill();window.removeEventListener('keydown',skip);media.removeEventListener('change',changed)}
 },{scope:root})
 return <div ref={root} className="opening-intro pts-move-loader" aria-hidden="true" data-lenis-prevent>
  <div className="pts-move-grid"/>
  <div className="pts-move-corner"><span className="pts-move-coordinate">PTS COOPERATION</span><span className="pts-move-coordinate">01 / NEXT MOVE</span></div>
  <div className="pts-move-center"><div className="pts-move-logo-mask"><div className="pts-move-logo"><img src="/art/pts-official-logo.png" alt=""/><span className="pts-move-dot"/></div></div><span className="pts-move-tag">СТРАТЕГІЯ — ДІЯ — РЕЗУЛЬТАТ</span><div className="pts-move-tile"/></div>
  <div className="pts-move-bottom"><span className="pts-move-coordinate">E2 — E4</span><div className="pts-move-progress"><i/></div><span className="pts-move-coordinate">MAKE YOUR MOVE.</span></div>
  <div className="pts-move-curtains"><i className="pts-move-curtain"/><i className="pts-move-curtain"/><i className="pts-move-curtain"/><i className="pts-move-curtain"/></div>
 </div>
}
