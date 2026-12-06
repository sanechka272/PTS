'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'

const SESSION_KEY='pts-intro-v1'
const SPRITE='/intro/sequence.webp'
export default function OpeningIntro(){
 const root=useRef<HTMLDivElement>(null)
 const sprite=useRef<HTMLDivElement>(null)
 const logo=useRef<HTMLImageElement>(null)
 useGSAP(()=>{
  const html=document.documentElement,el=root.current,layer=sprite.current
  if(!el||!layer||!logo.current||html.getAttribute('data-pts-intro')!=='pending')return
  let disposed=false,started=false,finished=false,timeout=0
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  const image=new Image()
  const frame={index:0}
  const finish=()=>{
   if(finished)return
   finished=true
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem(SESSION_KEY,'1')}catch{}
   requestAnimationFrame(()=>{if(!disposed)ScrollTrigger.refresh()})
  }
  const render=()=>{
   const i=Math.min(15,Math.max(0,Math.round(frame.index)))
   layer.style.backgroundPosition=((i%4)*100/3)+'% '+(Math.floor(i/4)*100/3)+'%'
  }
  const timeline=gsap.timeline({paused:true,onComplete:finish})
  timeline.to(frame,{index:15,duration:1.95,ease:'none',snap:'index',onUpdate:render},0)
  timeline.to(layer,{opacity:0,duration:.16,ease:'power1.out'},1.95)
  timeline.to(el,{clipPath:'inset(0% 0% 100% 0%)',duration:.58,ease:'power4.inOut'},2.23)
  const begin=(loaded:boolean)=>{
   if(disposed||started||finished)return
   if(html.getAttribute('data-pts-intro')!=='pending'){finish();return}
   started=true
   window.clearTimeout(timeout)
   if(motion.matches){finish();return}
   if(loaded){
    layer.style.backgroundImage='url("'+SPRITE+'")'
    layer.style.opacity='1'
    render()
   }else{
    layer.style.opacity='0'
    el.dataset.fallback='true'
   }
   timeline.play(0)
  }
  const skip=()=>{timeline.pause();finish()}
  const onKey=(event:KeyboardEvent)=>{if(event.key==='Escape')skip()}
  const onMotion=()=>{if(motion.matches)skip()}
  image.onload=()=>begin(true)
  image.onerror=()=>begin(false)
  image.src=SPRITE
  timeout=window.setTimeout(()=>begin(false),900)
  window.addEventListener('keydown',onKey)
  motion.addEventListener('change',onMotion)
  if(motion.matches)skip()
  return()=>{
   disposed=true
   window.clearTimeout(timeout)
   image.onload=null;image.onerror=null
   window.removeEventListener('keydown',onKey)
   motion.removeEventListener('change',onMotion)
   timeline.kill()
   html.removeAttribute('data-pts-intro')
  }
 },{scope:root})
 return <div ref={root} className="opening-intro" aria-hidden="true" data-lenis-prevent>
  <div className="opening-intro-stage">
   <img ref={logo} className="opening-intro-logo" src="/intro/logo.webp" alt="" width={700} height={275} fetchPriority="high"/>
   <div ref={sprite} className="opening-intro-sprite"/>
  </div>
 </div>
}
