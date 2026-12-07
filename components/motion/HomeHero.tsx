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
   const art=el.querySelector('.pts-hero-cgi-art img')
   if(!art)return
   gsap.fromTo(art,{scale:1.015,yPercent:0},{scale:1.055,yPercent:2,ease:'none',scrollTrigger:{trigger:el,start:'top top',end:'bottom top',scrub:true}})
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="pts-hero-cgi">
  <div className="pts-hero-cgi-art" aria-hidden="true">
   <img src="/art/pts-hero-cgi.webp" alt="" width={1672} height={876} fetchPriority="high" decoding="async"/>
  </div>
  <div className="pts-hero-cgi-shade" aria-hidden="true"/>
  <div className="hero-copy pts-hero-cgi-copy">{children}</div>
 </section>
}
