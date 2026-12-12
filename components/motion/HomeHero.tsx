'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'

export default function HomeHero({children}:{children:ReactNode}){
 const root=useRef<HTMLElement>(null)
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference) and (min-width:769px)',()=>{
   const art=el.querySelector('.pts-hero-editorial-art img')
   if(!art)return
   gsap.fromTo(art,{scale:1,yPercent:0},{scale:1.035,yPercent:1.5,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}})
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="pts-hero-editorial">
  <div className="pts-hero-editorial-art" aria-hidden="true">
   <img src="/art/pts-new-hero-art.webp" alt="" width={1662} height={946} fetchPriority="high" decoding="async"/>
  </div>
  <div className="pts-hero-editorial-shade" aria-hidden="true"/>
  <div className="hero-copy pts-hero-editorial-copy">{children}</div>
 </section>
}
