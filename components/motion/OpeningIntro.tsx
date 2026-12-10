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
  let alive=true,finished=false,watchdog=0,waitTimer=0,frame=0,tl:gsap.core.Timeline|null=null
  const controller=new AbortController()
  const finish=()=>{
   if(finished)return
   finished=true
   clearTimeout(watchdog);clearTimeout(waitTimer);controller.abort();tl?.kill()
   html.removeAttribute('data-pts-intro')
   try{sessionStorage.setItem('pts-intro-v2','1')}catch{}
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
    const previews=Array.from(document.querySelectorAll<HTMLImageElement>('.ref-orbit-card img')).slice(0,5)
    previews.forEach(img=>assets.push(img.decode().catch(()=>{})))
    assets.push(fetch('/models/pts-king.glb',{signal:controller.signal}).then(r=>r.arrayBuffer()).catch(()=>{}))
   }
   const ready=Promise.race([Promise.allSettled(assets),new Promise<void>(resolve=>{waitTimer=window.setTimeout(resolve,MOTION.textureWait)})])
   tl=gsap.timeline({paused:true})
   tl.fromTo('.pts-loader-half:first-child',{xPercent:-58,skewY:-13,rotation:-8,scaleY:.72},{xPercent:0,skewY:0,rotation:0,scaleY:1,duration:MOTION.loaderJoin,ease:'expo.out'},0)
    .fromTo('.pts-loader-half:last-child',{xPercent:58,skewY:13,rotation:8,scaleY:.72},{xPercent:0,skewY:0,rotation:0,scaleY:1,duration:MOTION.loaderJoin,ease:'expo.out'},0)
    .from('.pts-loader-caption',{opacity:0,y:8,duration:.45},.14)
   tl.play()
   ready.then(()=>{if(!alive||finished)return;clearTimeout(waitTimer);tl?.to('.pts-loader-half:first-child',{xPercent:-42,skewY:12,duration:MOTION.loaderSplit,ease:MOTION.easeIn},'>').to('.pts-loader-half:last-child',{xPercent:42,skewY:-12,duration:MOTION.loaderSplit,ease:MOTION.easeIn},'<').to(el,{clipPath:'inset(0 0 100% 0)',duration:MOTION.loaderLift,ease:MOTION.easeBoth,onComplete:finish},'-=.12')})
  }
  return()=>{alive=false;controller.abort();clearTimeout(watchdog);clearTimeout(waitTimer);cancelAnimationFrame(frame);tl?.kill();html.removeAttribute('data-pts-intro');window.removeEventListener('keydown',skip);media.removeEventListener('change',changed)}
 },{scope:root})
 return <div ref={root} className="opening-intro pts-session-loader" aria-hidden="true" data-lenis-prevent><div className="pts-loader-logo"><div className="pts-loader-half"/><div className="pts-loader-half"/></div><div className="pts-loader-caption">PTS COOPERATION <span>/</span> NEXT MOVE</div></div>
}
