'use client'
import { useRef } from 'react'
import { gsap,useGSAP } from '@/lib/gsap'
export default function Cursor(){
 const ref=useRef<HTMLDivElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)',()=>{
  const el=ref.current!;const x=gsap.quickTo(el,'x',{duration:.25,ease:'power3'}),y=gsap.quickTo(el,'y',{duration:.25,ease:'power3'}),scale=gsap.quickTo(el,'scale',{duration:.2})
  const move=(e:PointerEvent)=>{if(e.pointerType!=='mouse')return;gsap.set(el,{autoAlpha:1});x(e.clientX);y(e.clientY);scale(e.target instanceof Element&&e.target.closest('a,button')?3:1)}
  const leave=()=>gsap.set(el,{autoAlpha:0})
  window.addEventListener('pointermove',move);document.addEventListener('pointerleave',leave)
  return()=>{window.removeEventListener('pointermove',move);document.removeEventListener('pointerleave',leave)}
 });return()=>mm.revert()},{scope:ref})
 return <div ref={ref} className="cursor" aria-hidden="true"/>
}
