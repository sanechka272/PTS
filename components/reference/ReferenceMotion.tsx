'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
export default function ReferenceMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const hero=el.querySelector('.pr-hero-visual')
   if(hero)gsap.fromTo(hero,{scale:1},{scale:1.045,ease:'none',scrollTrigger:{trigger:hero.parentElement,start:'top top',end:'bottom top',scrub:true}})
   el.querySelectorAll('[data-pr-reveal]').forEach(node=>gsap.fromTo(node,{y:18,opacity:.6},{y:0,opacity:1,duration:.7,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:node,start:'top 94%',once:true}}))
  })
  return()=>mm.revert()
 },{scope:root})
 return <div className="pts-reference" ref={root}>{children}</div>
}
