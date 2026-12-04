'use client'
import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
export default function Reveal({ children, className='', torn=false }: {children:ReactNode;className?:string;torn?:boolean}) {
  const ref=useRef<HTMLDivElement>(null)
  useGSAP(() => {
    const mm=gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const from=torn?{clipPath:'inset(100% 0 0 0)'}:{opacity:0,y:24}
      const to=torn?{clipPath:'inset(0% 0 0 0)'}:{opacity:1,y:0}
      gsap.fromTo(ref.current,from,{...to,duration:1,ease:'power4.out',scrollTrigger:{trigger:ref.current,start:'top 90%',once:true}})
    })
    return ()=>mm.revert()
  },{scope:ref})
  return <div ref={ref} className={className}>{children}</div>
}
