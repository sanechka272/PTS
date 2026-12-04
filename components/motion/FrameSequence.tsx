'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
type Props={frames:number;path:string;ext?:string;pad?:number;mobileFrames?:number;poster:string;pin?:boolean;scrub?:number;end?:string;children?:ReactNode;className?:string}
export default function FrameSequence({frames,path,ext='webp',pad=4,mobileFrames=60,poster,pin=true,scrub=.5,end='+=250%',children,className=''}:Props){
 const wrap=useRef<HTMLElement>(null),canvas=useRef<HTMLCanvasElement>(null),progress=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const mm=gsap.matchMedia()
  mm.add({desktop:'(min-width: 769px)',mobile:'(max-width: 768px)',reduce:'(prefers-reduced-motion: reduce)'},ctx=>{
   if(ctx.conditions?.reduce)return
   const el=wrap.current!,cv=canvas.current!,c=cv.getContext('2d');if(!c)return
   const mobile=!!ctx.conditions?.mobile,count=mobile?mobileFrames:frames,folder=mobile?path+'mobile/':path
   let alive=true,active=true,last=-1,drawn=-1,loaded=0
   const scheduleIdle=(callback:()=>void, timeout:number, fallbackDelay:number):()=>void=>{
    if(typeof window.requestIdleCallback==='function' && typeof window.cancelIdleCallback==='function'){
     const id=window.requestIdleCallback(callback,{timeout});return()=>window.cancelIdleCallback(id)
    }
    const id=window.setTimeout(callback,fallbackDelay);return()=>window.clearTimeout(id)
   }
   let cancelRest:()=>void=()=>{}
   const images=new Map<number,HTMLImageElement>(),pending=new Set<HTMLImageElement>(),state={frame:0},abort=new AbortController()
   const render=(force=false)=>{
    if(!alive||!active||!images.size)return
    const n=Math.round(state.frame);if(n===last&&!force)return;last=n
    let best=-1,dist=Infinity;for(const k of images.keys()){if(Math.abs(k-n)<dist){best=k;dist=Math.abs(k-n)}}
    const im=images.get(best);if(!im||(!force&&drawn===best))return;drawn=best
    const scale=Math.max(cv.width/im.naturalWidth,cv.height/im.naturalHeight),w=im.naturalWidth*scale,h=im.naturalHeight*scale
    c.clearRect(0,0,cv.width,cv.height);c.drawImage(im,(cv.width-w)/2,(cv.height-h)/2,w,h);cv.style.opacity='1'
   }
   const resize=()=>{const dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.max(1,Math.round(cv.clientWidth*dpr));cv.height=Math.max(1,Math.round(cv.clientHeight*dpr));render(true)}
   const observer=new ResizeObserver(resize);observer.observe(el);resize()
   let indices:number[]=[]
   const load=(n:number)=>{const im=new Image();pending.add(im);im.decoding='async';const finish=()=>{pending.delete(im);if(!alive)return;loaded++;if(progress.current)progress.current.style.transform='scaleX('+loaded/count+')';if(loaded===count){ScrollTrigger.refresh()};pump()}
    im.onload=()=>{if(alive){images.set(n,im);render(true)}finish()};im.onerror=finish;im.src=folder+String(n+1).padStart(pad,'0')+'.'+ext
   }
   const pump=()=>{if(!alive)return;while(pending.size<4&&indices.length)load(indices.shift()!)}
   const start=()=>{fetch(folder+'manifest.json',{signal:abort.signal}).then(r=>r.ok?r.json():null).then(data=>{
    if(!alive||!data||data.frames!==count)return
    indices=Array.from({length:count},(_,i)=>i).filter(i=>i%4===0);pump()
    const rest=()=>{if(!alive)return;indices.push(...Array.from({length:count},(_,i)=>i).filter(i=>i%4!==0));pump()}
    cancelRest=scheduleIdle(rest,1500,100)
   }).catch(()=>{})}
   const cancelStart=scheduleIdle(start,1800,150)
   const timeline=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:mobile?(className.includes('home-hero')?'+=180%':'+=100%'):end,scrub,pin,anticipatePin:1,invalidateOnRefresh:true,onToggle:self=>{active=self.isActive;if(active)render(true)}}})
   timeline.to(state,{frame:count-1,snap:'frame',duration:1,ease:'none',onUpdate:()=>render()},0)
   timeline.to('.hero-art',{scale:1.035,duration:1,ease:'none'},0)
   timeline.to('.hero-copy',{yPercent:-24,opacity:0,duration:.5,ease:'none'},.45)
   const posterImage=el.querySelector('img');const refresh=()=>{if(alive)ScrollTrigger.refresh()};posterImage?.addEventListener('load',refresh);const refreshFrame=requestAnimationFrame(refresh);document.fonts.ready.then(refresh)
   return()=>{alive=false;abort.abort();observer.disconnect();cancelAnimationFrame(refreshFrame);posterImage?.removeEventListener('load',refresh);pending.forEach(im=>{im.onload=null;im.onerror=null;im.src=''});cancelStart();cancelRest();cv.style.opacity='0';if(progress.current)progress.current.style.transform='scaleX(0)'}
  })
  return()=>mm.revert()
 },{scope:wrap})
 return <section ref={wrap} className={'hero '+className}><div className="hero-art"><picture><source media="(max-width: 768px)" srcSet={path+"mobile/0001.webp"}/><img src={poster} alt="" fetchPriority="high" decoding="async"/></picture><canvas ref={canvas} aria-hidden="true"/></div><div className="hero-copy">{children}</div><div ref={progress} className="frame-progress" aria-hidden="true"/></section>
}
