'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'

const columns=16,rows=4
function vertex(x:number,y:number,t:number,amplitude=1){
 const px=-150+x*124
 const py=734+y*83+amplitude*(Math.sin(x*.67+t+y*.24)*24+Math.sin(x*.29-t*.65)*16)+x*5.2
 return [px,py]
}
function tile(x:number,y:number,t:number,amplitude=1){
 return [[x,y],[x+1,y],[x+1,y+1],[x,y+1]].map(([a,b])=>vertex(a,b,t,amplitude).map(v=>v.toFixed(2)).join(',')).join(' ')
}
const tiles=Array.from({length:columns*rows},(_,i)=>({x:i%columns,y:Math.floor(i/columns)}))
function ChessScene(){return <svg className="home-hero-scene" viewBox="0 0 1680 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
  <radialGradient id="pts-hero-bg" cx="76%" cy="53%" r="75%"><stop stopColor="#1b1917"/><stop offset="1" stopColor="#0b0b0b"/></radialGradient>
  <linearGradient id="pts-hero-metal" x1="0" y1=".12" x2="1" y2=".33"><stop stopColor="#33312e"/><stop offset=".12" stopColor="#a7a398"/><stop offset=".25" stopColor="#e0d8c7"/><stop offset=".39" stopColor="#716d65"/><stop offset=".56" stopColor="#252523"/><stop offset=".72" stopColor="#10100f"/><stop offset=".89" stopColor="#3f3b35"/><stop offset="1" stopColor="#111110"/></linearGradient>
  <linearGradient id="pts-hero-rim" x1=".15" y1="0" x2=".8" y2="1"><stop stopColor="#cfc6b7"/><stop offset=".22" stopColor="#494641"/><stop offset=".55" stopColor="#101010"/><stop offset="1" stopColor="#555047"/></linearGradient>
  <radialGradient id="pts-hero-sun" cx="34%" cy="32%" r="85%"><stop stopColor="#f32a1c"/><stop offset=".72" stopColor="#c91c15"/><stop offset="1" stopColor="#8e110f"/></radialGradient>
  <linearGradient id="pts-hero-flag-light" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#090909" stopOpacity=".42"/><stop offset=".35" stopColor="#090909" stopOpacity=".08"/><stop offset="1" stopColor="#090909" stopOpacity=".56"/></linearGradient>
  <linearGradient id="pts-hero-text-shade"><stop stopColor="#0a0a0a" stopOpacity=".45"/><stop offset=".48" stopColor="#0a0a0a" stopOpacity=".13"/><stop offset="1" stopColor="#0a0a0a" stopOpacity="0"/></linearGradient>
  <radialGradient id="pts-hero-vignette"><stop offset=".42" stopColor="#000" stopOpacity="0"/><stop offset="1" stopColor="#000" stopOpacity=".4"/></radialGradient>
  <filter id="pts-hero-shadow" x="-40%" y="-50%" width="180%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
 </defs>
 <rect width="1680" height="900" fill="url(#pts-hero-bg)"/>
 <g className="home-scene-depth">
  <g className="home-sun-scroll"><circle className="home-sun" cx="1240" cy="552" r="205" fill="url(#pts-hero-sun)"/></g>
  <g className="home-flag">{tiles.map(({x,y},i)=><polygon key={i} data-tile={i} points={tile(x,y,0)} fill={(x+y)%2?'#181816':'#c3bcae'}/>)}</g>
  <rect y="660" width="1680" height="240" fill="url(#pts-hero-flag-light)" pointerEvents="none"/>
  <g className="home-king-scroll">
   <ellipse cx="1360" cy="833" rx="190" ry="26" fill="#000" opacity=".7" filter="url(#pts-hero-shadow)"/>
   <g className="home-king-float">
    <g transform="translate(1190 218) scale(1.25)" fill="url(#pts-hero-metal)" stroke="#25231f" strokeWidth="1.8" strokeLinejoin="round">
     <path d="M137 0H174V39H213V75H174V118H137V75H98V39H137Z"/>
     <path d="M69 115Q155 83 239 115L228 156Q212 179 185 183H125Q91 175 81 154Z"/>
     <ellipse cx="154" cy="182" rx="95" ry="23" fill="url(#pts-hero-rim)"/>
     <path d="M117 196H191Q184 278 202 333Q214 368 253 409H55Q94 365 106 333Q124 278 117 196Z"/>
     <ellipse cx="154" cy="410" rx="105" ry="21" fill="url(#pts-hero-rim)"/>
     <rect x="36" y="418" width="236" height="33" rx="12"/>
     <rect x="16" y="453" width="276" height="34" rx="13"/>
     <path d="M117 207Q127 310 82 390" fill="none" stroke="#e9e1d3" strokeOpacity=".32" strokeWidth="3"/>
     <path d="M42 425Q148 420 263 424M23 460Q160 451 285 459" stroke="#ddd4c3" strokeOpacity=".22" fill="none" strokeWidth="2"/>
    </g>
   </g>
  </g>
 </g>
 <rect width="1680" height="900" fill="url(#pts-hero-text-shade)"/>
 <rect width="1680" height="900" fill="url(#pts-hero-vignette)"/>
 </svg>}

export default function HomeHero({children}:{children:ReactNode}){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const desktop=window.matchMedia('(min-width:769px)')
   const polygons=Array.from(el.querySelectorAll<SVGPolygonElement>('[data-tile]'))
   const html=document.documentElement
   let visible=true,started=false,elapsed=0,lastFrame=-1,disposed=false
   const phase={amplitude:1,scroll:0}
   const entry=gsap.timeline({paused:true})
   entry.fromTo('.home-king-float',{opacity:0,y:52,scale:.92},{opacity:1,y:0,scale:1,duration:1.22,ease:'power3.out'},0)
   entry.fromTo('.home-sun',{opacity:0,scale:.78},{opacity:1,scale:1,duration:1.25,ease:'expo.out'},.12)
   entry.fromTo('.hero-line>span',{yPercent:110},{yPercent:0,duration:.87,stagger:.12,ease:'expo.out'},.14)
   entry.fromTo('.hero-copy .eyebrow,.hero-caption,.scroll-hint',{opacity:0,y:12},{opacity:1,y:0,duration:.7,stagger:.09,ease:'power2.out'},.34)
   const ambient=gsap.timeline({paused:true,repeat:-1,yoyo:true,defaults:{ease:'sine.inOut'}})
   ambient.to('.home-king-float',{y:-13,rotation:1.8,duration:3.2},0)
   ambient.to('.home-sun',{scale:1.045,duration:3.2},0)
   const launch=()=>{
    if(started||disposed||html.getAttribute('data-pts-intro')==='pending')return
    started=true
    entry.eventCallback('onComplete',()=>{if(visible&&!disposed)ambient.play()})
    entry.play(0)
   }
   const observer=new MutationObserver(launch)
   observer.observe(html,{attributes:true,attributeFilter:['data-pts-intro']})
   launch()
   const visibility=new IntersectionObserver(entries=>{
    visible=entries[0]?.isIntersecting??false
    if(!visible){ambient.pause()}else if(started&&entry.progress()===1){ambient.resume()}
   },{threshold:0})
   visibility.observe(el)
   const tick=(_time:number,delta:number)=>{
    if(!visible||!started)return
    elapsed+=Math.min(delta,50)/1000
    const frame=Math.floor(elapsed*45)
    if(frame===lastFrame)return
    lastFrame=frame
    const t=elapsed*1.1+phase.scroll*3.2
    polygons.forEach((polygon,i)=>{const item=tiles[i];if(item)polygon.setAttribute('points',tile(item.x,item.y,t,phase.amplitude))})
   }
   gsap.ticker.add(tick)
   const scrollMM=gsap.matchMedia()
   scrollMM.add({desktop:'(min-width:769px)',mobile:'(max-width:768px)'},ctx=>{
    const big=!!ctx.conditions?.desktop
    const tl=gsap.timeline({scrollTrigger:{trigger:el,start:'top top',end:big?'+=250%':'+=135%',pin:true,scrub:.7,anticipatePin:1,invalidateOnRefresh:true}})
    tl.to(phase,{scroll:1,amplitude:1.65,duration:1,ease:'none'},0)
    tl.to('.home-king-scroll',{xPercent:big?-12:-5,yPercent:-4,rotation:-5,scale:1.10,duration:1,ease:'none'},0)
    tl.to('.home-sun-scroll',{scale:1.16,xPercent:-7,duration:1,ease:'none'},0)
    tl.to('.hero-copy',{yPercent:-32,opacity:0,duration:.5,ease:'none'},.38)
    return()=>{phase.scroll=0;phase.amplitude=1}
   })
   const pointerMM=gsap.matchMedia()
   pointerMM.add('(min-width:769px) and (pointer:fine)',()=>{
    const depth=el.querySelector<SVGGElement>('.home-scene-depth')
    if(!depth)return
    const x=gsap.quickTo(depth,'x',{duration:.65,ease:'power3.out'}),y=gsap.quickTo(depth,'y',{duration:.65,ease:'power3.out'})
    const move=(event:PointerEvent)=>{if(!visible||!started)return;const r=el.getBoundingClientRect();x((event.clientX-r.left-r.width/2)*.017);y((event.clientY-r.top-r.height/2)*.017)}
    const leave=()=>{x(0);y(0)}
    el.addEventListener('pointermove',move);el.addEventListener('pointerleave',leave)
    return()=>{el.removeEventListener('pointermove',move);el.removeEventListener('pointerleave',leave)}
   })
   let ready=true
   document.fonts.ready.then(()=>{if(ready)ScrollTrigger.refresh()})
   return()=>{disposed=true;ready=false;observer.disconnect();visibility.disconnect();gsap.ticker.remove(tick);scrollMM.revert();pointerMM.revert();polygons.forEach((p,i)=>{const item=tiles[i];if(item)p.setAttribute('points',tile(item.x,item.y,0))})}
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="hero home-hero home-hero-live"><div className="home-hero-art"><ChessScene/></div><div className="hero-copy">{children}</div></section>
}
