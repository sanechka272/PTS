'use client'
import {useRef,type ReactNode} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'

export default function CaseMotion({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const hero=el.querySelector<HTMLElement>('.pr-catalog-hero,.pr-detail-hero')
   if(hero){
    const image=hero.querySelector<HTMLElement>('.pr-hero-visual img,.pr-detail-visual img')
    const copy=hero.querySelectorAll<HTMLElement>('.pr-catalog-copy > *, .pr-detail-copy > *')
    const tl=gsap.timeline({defaults:{ease:'power3.out'}})
    if(image)tl.fromTo(image,{clipPath:'inset(0 0 0 18%)',scale:1.065,opacity:.65},{clipPath:'inset(0 0 0 0%)',scale:1,opacity:1,duration:1.1,clearProps:'clipPath,opacity,transform'},0)
    if(copy.length)tl.fromTo(copy,{y:25,opacity:.5},{y:0,opacity:1,stagger:.09,duration:.72,clearProps:'opacity,transform'},.08)
    const parallax=gsap.matchMedia()
    parallax.add('(min-width: 821px)',()=>{
      if(image)gsap.to(image,{scale:1.035,yPercent:1.2,ease:'none',scrollTrigger:{trigger:hero,start:'top top',end:'bottom top',scrub:.65,invalidateOnRefresh:true}})
    })
    el.querySelectorAll<HTMLElement>('.pr-detail-content > section,.pr-case-pagination > a').forEach(node=>{
      gsap.fromTo(node,{y:26,opacity:.45},{y:0,opacity:1,duration:.72,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:node,start:'top 96%',once:true}})
    })
    el.querySelectorAll<HTMLElement>('.pr-detail-results .pr-metrics').forEach(group=>{
      gsap.fromTo(group.querySelectorAll('strong'),{y:14,opacity:.35,clipPath:'inset(0 0 100% 0)'},{y:0,opacity:1,clipPath:'inset(0 0 0% 0)',duration:.8,stagger:.13,ease:'power3.out',clearProps:'transform,opacity,clipPath',scrollTrigger:{trigger:group,start:'top 94%',once:true}})
    })
    el.querySelectorAll<HTMLElement>('[data-case-reveal]').forEach(node=>{
      const items=node.querySelectorAll<HTMLElement>('.pr-editorial-solutions li,.pr-editorial-process li,.pr-gallery-track>button')
      if(items.length)gsap.fromTo(items,{y:16,opacity:.55},{y:0,opacity:1,duration:.6,stagger:.075,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:node,start:'top 92%',once:true}})
    })
    el.querySelectorAll<HTMLElement>('.pr-result-accent').forEach(line=>gsap.fromTo(line,{scaleX:0},{scaleX:1,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:line.parentElement,start:'top 92%',once:true}}))
    return()=>parallax.revert()
   }
  })
  const frame=requestAnimationFrame(()=>ScrollTrigger.refresh())
  return()=>{cancelAnimationFrame(frame);mm.revert()}
 },{scope:root})
 return <div ref={root} className="pts-reference pr-case-motion">{children}</div>
}
