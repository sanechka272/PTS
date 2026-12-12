'use client'
import dynamic from 'next/dynamic'
import {useCallback,useEffect,useRef,useState,type PointerEvent as ReactPointerEvent,type MouseEvent as ReactMouseEvent} from 'react'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'
import type {RibbonMotion} from '@/components/motion/RibbonModel'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'

const King=dynamic(()=>import('@/components/motion/RibbonModel'),{ssr:false})
const art:Record<string,string>={
 'cyprus-real-estate':'/redesign/catalog-villa.webp',
 'cottage-town':'/redesign/catalog-houses.webp',
 'renovation-usa':'/redesign/catalog-renovation.webp',
 'reset-clinic':'/redesign/catalog-reception.webp',
 'the-camp':'/portfolio/gallery/the-camp-hero.jpg',
 'aqua-crystal':'/portfolio/gallery/aqua-crystal-hero.jpg',
 'mk-invest':'/portfolio/gallery/mk-invest-hero.jpg'
}
const records=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug))]
const order=['reset-clinic','mk-invest','aqua-crystal','the-camp','renovation-usa','cyprus-real-estate','cottage-town']
const cases=order.flatMap(slug=>records.filter(p=>p.slug===slug))
const total=cases.length
const mod=(n:number,m:number)=>((n%m)+m)%m
const slot=(i:number,active:number)=>mod(i-active+Math.floor(total/2),total)-Math.floor(total/2)
function NavArrow({left=false}:{left?:boolean}){return <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={left?{transform:'rotate(180deg)'}:undefined}><path d="M4 12h15m-6-6 6 6-6 6"/></svg>}
export default function CaseOrbit(){
 const [active,setActive]=useState(0),[ready,setReady]=useState(false),[failed,setFailed]=useState(false)
 const scene=useRef<HTMLElement>(null)
 const motion=useRef<RibbonMotion>({yaw:.48,roll:0,pitch:.06,zoom:1.04})
 const angle=useRef(.48),target=useRef(.48),raf=useRef(0),lastFrame=useRef(0)
 const gesture=useRef<{id:number;x:number;y:number;moved:boolean}|null>(null),suppressClick=useRef(0)
 const move=useCallback((delta:number)=>{
  if(!delta)return
  target.current+=delta*.68
  setActive(a=>mod(a+delta,total))
  cancelAnimationFrame(raf.current)
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  lastFrame.current=0
  const animate=(now:number)=>{
   const dt=lastFrame.current?Math.min(.05,(now-lastFrame.current)/1000):.016
   lastFrame.current=now
   angle.current+=(target.current-angle.current)*(1-Math.exp(-dt*9))
   if(Math.abs(target.current-angle.current)<.001)angle.current=target.current
   motion.current.yaw=angle.current
   motion.current.requestRender?.()
   if(angle.current!==target.current)raf.current=requestAnimationFrame(animate)
  }
  raf.current=requestAnimationFrame(animate)
 },[])
 useEffect(()=>()=>cancelAnimationFrame(raf.current),[])
 useEffect(()=>{
  const el=scene.current;if(!el)return
  let last=0,acc=0
  const wheel=(e:WheelEvent)=>{
   if(e.ctrlKey||e.metaKey||window.matchMedia('(pointer:coarse)').matches||Math.abs(e.deltaY)+Math.abs(e.deltaX)<1)return
   e.preventDefault()
   const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY
   const now=performance.now()
   if(now-last<480)return
   acc+=d*(e.deltaMode===1?16:e.deltaMode===2?400:1)
   if(Math.abs(acc)>42){move(Math.sign(acc));last=now;acc=0}
  }
  el.addEventListener('wheel',wheel,{passive:false})
  return()=>el.removeEventListener('wheel',wheel)
 },[move])
 const down=(e:ReactPointerEvent<HTMLElement>)=>{
  if(!e.isPrimary||e.button!==0||(e.target as HTMLElement).closest('button'))return
  gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false}
 }
 const drag=(e:ReactPointerEvent<HTMLElement>)=>{
  const g=gesture.current;if(!g||g.id!==e.pointerId)return
  if(!g.moved&&Math.abs(e.clientX-g.x)>16&&Math.abs(e.clientX-g.x)>Math.abs(e.clientY-g.y)*1.25){
   g.moved=true
   try{e.currentTarget.setPointerCapture(e.pointerId)}catch{}
  }
 }
 const up=(e:ReactPointerEvent<HTMLElement>)=>{
  const g=gesture.current;gesture.current=null
  if(!g||g.id!==e.pointerId)return
  if(g.moved){suppressClick.current=performance.now()+350;if(Math.abs(e.clientX-g.x)>36)move(e.clientX<g.x?1:-1)}
  try{if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}catch{}
 }
 const click=(e:ReactMouseEvent<HTMLAnchorElement>)=>{if(performance.now()<suppressClick.current)e.preventDefault()}
 const onReady=useCallback(()=>setReady(true),[])
 const onFailure=useCallback(()=>setFailed(true),[])
 return <section ref={scene} className="co-case-orbit" aria-label="Інтерактивна галерея кейсів" data-lenis-prevent onPointerDown={down} onPointerMove={drag} onPointerUp={up} onPointerCancel={()=>{gesture.current=null}} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>
  <h1>КЕЙСИ<span>.</span></h1>
  <div className="co-case-floor" aria-hidden="true"/>
  <div className="co-case-plinth" aria-hidden="true"><i/><b/></div>
  <svg className="co-case-orbit-line" viewBox="0 0 1600 720" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="co-orbit-stroke" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffffff" stopOpacity=".2"/><stop offset=".55" stopColor="#ffffff"/><stop offset="1" stopColor="#ffffff" stopOpacity=".75"/></linearGradient></defs><ellipse cx="805" cy="372" rx="733" ry="146" transform="rotate(-5 805 372)" fill="none" stroke="url(#co-orbit-stroke)" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/></svg>
  <div className="co-case-king" aria-hidden="true">
   <img className={'co-case-fallback'+(ready&&!failed?' is-hidden':'')} src="/brand/spiral-king.svg" alt=""/>
   {!failed&&<div className="co-case-webgl"><King motion={motion} onReady={onReady} onFailure={onFailure}/></div>}
  </div>
  <div className="co-case-cards">{cases.map((p,i)=>{
   const s=slot(i,active)
   return <TransitionLink key={p.slug} href={'/cases/'+p.slug} className="co-case-card" data-slot={s} aria-label={'Детальніше: '+p.name} tabIndex={Math.abs(s)>2?-1:0} onClick={click} draggable={false}>
    <img src={art[p.slug]||p.art} alt="" draggable={false} decoding="async"/>
    <span className="co-case-card-shade"/>
    <span className="co-case-card-title">{p.name}</span><span className="co-case-card-arrow"><ArrowIcon/></span>
    <span className="co-case-illustration">Ілюстрація</span>
   </TransitionLink>
  })}</div>
  <div className="co-case-controls">
   <button type="button" aria-label="Попередній кейс" onClick={()=>move(-1)}><NavArrow left/></button>
   <div className="co-case-progress" role="group" aria-label="Вибір кейсу">{cases.map((p,i)=><button type="button" key={p.slug} aria-label={p.name} aria-current={i===active?'true':undefined} onClick={()=>move(slot(i,active))}><i/></button>)}</div>
   <button type="button" aria-label="Наступний кейс" onClick={()=>move(1)}><NavArrow/></button>
  </div>
  <span className="co-case-sr" aria-live="polite">{cases[active].name} — {active+1} із {total}</span>
 </section>
}
