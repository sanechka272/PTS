'use client'
import {useCallback,useEffect,useRef,useState} from 'react'
import {gsap,ScrollTrigger} from '@/lib/gsap'
import dynamic from 'next/dynamic'
import type {RibbonMotion} from './RibbonModel'
const RibbonModel=dynamic(()=>import('./RibbonModel'),{ssr:false})

const SESSION='pts-intro-spiral-v4'

export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null)
 const motion=useRef<RibbonMotion>({yaw:.72,pitch:.22,roll:-.14,zoom:1.1})
 const startRef=useRef<()=>void>(()=>{})
 const [mounted,setMounted]=useState(false)
 const [ready,setReady]=useState(false)
 const onReady=useCallback(()=>{setReady(true);startRef.current()},[])
 const onFailure=useCallback(()=>{setReady(false);startRef.current()},[])
 useEffect(()=>{
  const el=root.current,html=document.documentElement
  if(!el||html.dataset.ptsIntro!=='pending')return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let alive=true,finished=false,started=false,tl:gsap.core.Timeline|null=null,wait=0,deadline=0,frame=0
  const query=(s:string)=>Array.from(el.querySelectorAll<HTMLElement>(s))
  const counter=el.querySelector<HTMLElement>('.si-count-number')
  const meter={value:0}
  const finish=()=>{
   if(finished||!alive)return
   finished=true;clearTimeout(wait);clearTimeout(deadline);tl?.kill()
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem(SESSION,'1')}catch{}
   setMounted(false)
   frame=requestAnimationFrame(()=>{if(alive)ScrollTrigger.refresh()})
  }
  const start=()=>{
   if(!alive||finished||started)return
   if(html.dataset.ptsIntro!=='pending'){finish();return}
   started=true;clearTimeout(wait)
   const p=motion.current
   gsap.set(query('.si-title-line'),{y:0,yPercent:114})
   gsap.set(query('.si-mask'),{y:0,yPercent:101})
   tl=gsap.timeline({onComplete:finish})
   tl.to(query('.si-model'),{opacity:1,duration:.28,ease:'power2.out'},0)
     .to(p,{yaw:.72+Math.PI*2,pitch:.09,roll:-.05,zoom:.98,duration:1.45,ease:'sine.inOut',onUpdate:()=>{p.requestRender?.()}},0)
     .to(query('.si-title-line'),{yPercent:0,duration:.48,stagger:.1,ease:'power3.out'},.2)
     .to(meter,{value:100,duration:1.6,ease:'none',onUpdate:()=>{if(counter)counter.textContent=String(Math.floor(meter.value)).padStart(2,'0')}},0)
     .to(query('.si-progress i'),{scaleX:1,duration:1.6,ease:'none'},0)
     .to(query('.si-title'),{opacity:0,duration:.22,ease:'sine.inOut'},1.35)
     .to(query('.si-meta,.si-bottom'),{opacity:0,duration:.2,ease:'sine.inOut'},1.5)
     .to(query('.si-mask'),{yPercent:0,duration:.3,ease:'power2.inOut'},1.55)
     .to(query('.si-brand'),{opacity:1,duration:.2,ease:'power2.out'},1.8)
     .to(query('.si-brand'),{opacity:0,duration:.18,ease:'sine.inOut'},2.12)
     .to(el,{clipPath:'inset(0 0 100% 0)',duration:.38,ease:'power2.inOut'},2.24)
   tl.timeScale(1.5)
  }
  const skip=(e:KeyboardEvent)=>{if(e.key==='Escape')finish()}
  const change=()=>{if(media.matches)finish()}
  window.addEventListener('keydown',skip);media.addEventListener('change',change)
  startRef.current=start
  if(media.matches)finish()
  else{
   deadline=window.setTimeout(finish,2400)
   wait=window.setTimeout(start,100)
   setMounted(true)
  }
  return()=>{alive=false;startRef.current=()=>{};clearTimeout(wait);clearTimeout(deadline);cancelAnimationFrame(frame);tl?.kill();window.removeEventListener('keydown',skip);media.removeEventListener('change',change)}
 },[])
 return <div ref={root} className="opening-intro pts-spiral-intro" aria-hidden="true" data-lenis-prevent>
  <div className="si-model" data-ready={ready?'true':'false'}>{mounted&&<RibbonModel motion={motion} onReady={onReady} onFailure={onFailure}/>}</div>
  <div className="si-meta"><span>PTS COOPERATION®</span><span>01 — THE NEXT MOVE</span></div>
  <div className="si-title"><p>STRATEGY IS EVERYTHING.</p><div className="si-line-mask"><strong className="si-title-line">THE NEXT</strong></div><div className="si-line-mask"><strong className="si-title-line si-outline">MOVE.</strong></div></div>
  <div className="si-bottom"><span>PERFORMANCE / STRATEGY</span><div className="si-progress"><i/></div><span className="si-count"><span className="si-count-number">00</span>%</span></div>
  <div className="si-mask"/>
  <div className="si-brand"><img src="/brand/lockup-white.svg" alt=""/><span>MAKE YOUR NEXT MOVE.</span></div>
 </div>
}
