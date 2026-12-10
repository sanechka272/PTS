'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
export default function StudioMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const hero=el.querySelector('.studio-hero-art')
   if(hero)gsap.fromTo(hero,{scale:1},{scale:1.065,yPercent:3,ease:'none',scrollTrigger:{trigger:hero.parentElement,start:'top top',end:'bottom top',scrub:true}})
   el.querySelectorAll<HTMLElement>('[data-studio-reveal]').forEach(node=>{
    gsap.fromTo(node,{y:32,opacity:.45},{y:0,opacity:1,duration:.82,ease:'power3.out',scrollTrigger:{trigger:node,start:'top 92%',once:true},clearProps:'transform,opacity'})
   })
  })
  return()=>mm.revert()
 },{scope:root})
 return <div ref={root} className="studio">{children}</div>
}
