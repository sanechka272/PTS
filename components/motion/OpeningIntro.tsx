'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'

export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const html=document.documentElement,el=root.current
  if(!el||html.getAttribute('data-pts-intro')!=='pending')return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let alive=true,finished=false,started=false,watchdog=0,wait=0,frame=0,tl:gsap.core.Timeline|null=null
  const finish=()=>{
   if(finished)return
   finished=true;clearTimeout(watchdog);clearTimeout(wait);tl?.kill()
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem('pts-intro-checkmate-v2','1')}catch{}
   cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>{if(alive)ScrollTrigger.refresh()})
  }
  const skip=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()}
  const changed=()=>{if(media.matches)finish()}
  window.addEventListener('keydown',skip);media.addEventListener('change',changed)
  if(media.matches)finish()
  else{
   watchdog=window.setTimeout(finish,4200)
   const start=()=>{
    if(!alive||finished||started)return
    started=true;clearTimeout(wait)
    tl=gsap.timeline({onComplete:finish})
    tl.fromTo('.cm-shot',{scale:1.27,xPercent:-6,yPercent:3},{scale:1.02,xPercent:0,yPercent:0,duration:1.48,ease:'power3.out'},0)
     .fromTo('.cm-shot',{opacity:0},{opacity:1,duration:.42,ease:'power2.out'},0)
     .fromTo('.cm-title-line',{yPercent:110},{yPercent:0,duration:.54,stagger:.10,ease:'power4.out'},.18)
     .fromTo('.cm-kicker',{opacity:0,y:10},{opacity:1,y:0,duration:.34},.08)
     .fromTo('.cm-ray',{xPercent:-110,opacity:0},{xPercent:38,opacity:.72,duration:.85,ease:'power2.inOut'},.36)
     .to('.cm-ray',{opacity:0,duration:.38},1.0)
     .fromTo('.cm-red-flash',{opacity:0},{opacity:.27,duration:.14,ease:'power2.out'},1.19)
     .to('.cm-red-flash',{opacity:0,duration:.30},1.33)
     .call(()=>{void import('@/lib/sound').then(m=>{if(alive&&!finished)m.playEffect('checkmate')})},[],1.24)
     .to('.cm-type',{opacity:0,y:-15,duration:.28,ease:'power3.in'},1.27)
     .fromTo('.cm-wipe',{xPercent:-105},{xPercent:0,duration:.53,ease:'power4.inOut'},1.35)
     .to('.cm-shot',{opacity:0,duration:.08},1.79)
     .fromTo('.cm-logo-inner',{yPercent:108},{yPercent:0,duration:.55,ease:'expo.out'},1.78)
     .fromTo('.cm-dot',{scale:0},{scale:1,duration:.23,ease:'back.out(1.4)'},2.17)
     .fromTo('.cm-caption',{opacity:0,y:8},{opacity:1,y:0,duration:.28},2.11)
     .to('.cm-progress i',{scaleX:1,duration:2.36,ease:'none'},0)
     .to('.cm-logo,.cm-meta,.cm-bottom',{opacity:0,y:-12,duration:.24,ease:'power2.in'},2.60)
     .to(el,{clipPath:'inset(0 0 100% 0)',duration:.54,ease:'power4.inOut'},2.73)
   }
   const art=el.querySelector<HTMLImageElement>('.cm-shot img')
   wait=window.setTimeout(start,420)
   if(art)art.decode().then(start,start);else start()
  }
  return()=>{alive=false;clearTimeout(watchdog);clearTimeout(wait);cancelAnimationFrame(frame);tl?.kill();window.removeEventListener('keydown',skip);media.removeEventListener('change',changed)}
 },{scope:root})
 return <div ref={root} className="opening-intro pts-checkmate" aria-hidden="true" data-lenis-prevent>
  <div className="cm-shot"><img src="/art/pts-hero-cgi.webp" alt="" width={1672} height={876} fetchPriority="high"/><div className="cm-shot-shade"/></div>
  <div className="cm-ray"/><div className="cm-red-flash"/>
  <div className="cm-meta"><span>PTS COOPERATION</span><span>01 / CHECKMATE</span></div>
  <div className="cm-type"><p className="cm-kicker">[ YOUR NEXT MOVE ]</p><div className="cm-title-mask"><strong className="cm-title-line">CHECK</strong></div><div className="cm-title-mask"><strong className="cm-title-line">MATE<span>.</span></strong></div></div>
  <div className="cm-wipe"/>
  <div className="cm-logo"><div className="cm-logo-mask"><div className="cm-logo-inner"><img src="/art/pts-official-logo.png" alt=""/><span className="cm-dot"/></div></div><span className="cm-caption">ЗРОБИМО НАСТУПНИЙ ХІД.</span></div>
  <div className="cm-bottom"><span>STRATEGY / ACTION / RESULT</span><div className="cm-progress"><i/></div><span>NEXT MOVE</span></div>
 </div>
}
