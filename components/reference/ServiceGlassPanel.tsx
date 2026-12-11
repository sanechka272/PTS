'use client'
import {useEffect,useRef,type ReactNode,type CSSProperties,type PointerEvent} from 'react'

export default function ServiceGlassPanel({id,index,children}:{id:string;index:number;children:ReactNode}){
 const root=useRef<HTMLElement>(null)
 const frame=useRef(0)
 const target=useRef({x:50,y:25})
 useEffect(()=>{
  const el=root.current
  if(!el)return
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  // Reveal once; no GSAP refresh can hide these cards after they have appeared.
  if(reduced.matches||!('IntersectionObserver'in window))return
  const observer=new IntersectionObserver(entries=>{
   if(!entries.some(entry=>entry.isIntersecting))return
   observer.disconnect()
   // Only the decorative surface animates on already-visible cards.
   el.dataset.glassEntered='true'
  },{threshold:.16})
  observer.observe(el)
  return()=>{observer.disconnect();if(frame.current)cancelAnimationFrame(frame.current)}
 },[])
 function move(e:PointerEvent<HTMLElement>){
  if(e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const el=root.current
  if(!el)return
  const rect=el.getBoundingClientRect()
  target.current={x:Math.min(100,Math.max(0,(e.clientX-rect.left)/Math.max(1,rect.width)*100)),y:Math.min(100,Math.max(0,(e.clientY-rect.top)/Math.max(1,rect.height)*100))}
  if(frame.current)return
  frame.current=requestAnimationFrame(()=>{
   frame.current=0
   el.style.setProperty('--glass-x',target.current.x.toFixed(2)+'%')
   el.style.setProperty('--glass-y',target.current.y.toFixed(2)+'%')
  })
 }
 function leave(){
  if(frame.current)cancelAnimationFrame(frame.current)
  frame.current=0
  root.current?.style.removeProperty('--glass-x')
  root.current?.style.removeProperty('--glass-y')
 }
 return <section id={id} ref={root} className="pr-service-panel pr-glass-panel" data-glass-tone={index%2?'dark':'light'} style={{'--glass-delay':(index*85)+'ms'} as CSSProperties} onPointerMove={move} onPointerLeave={leave}>
  <div className="pr-glass-surface" aria-hidden="true"/>
  <div className="pr-glass-light" aria-hidden="true"/>
  <div className="pr-glass-sweep" aria-hidden="true"/>
  <svg className="pr-glass-rim" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="pr-glass-rim-desktop" d="M8.2 .25H99.7L91.8 99.75H.3Z" vectorEffect="non-scaling-stroke"/><rect className="pr-glass-rim-mobile" x=".25" y=".25" width="99.5" height="99.5" rx="2" vectorEffect="non-scaling-stroke"/></svg>
  {children}
 </section>
}
