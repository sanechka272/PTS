'use client'
import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
export default function ParallaxLayer({children,className=''}:{children:ReactNode;className?:string}){
 const ref=useRef<HTMLDivElement>(null)
 useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.fromTo('.parallax-layer',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:ref.current,start:'top bottom',end:'bottom top',scrub:true}})});return()=>mm.revert()},{scope:ref})
 return <div ref={ref} className={'parallax-wrap '+className}><div className="parallax-layer">{children}</div></div>
}
