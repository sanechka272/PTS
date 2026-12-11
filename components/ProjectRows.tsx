'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {TransitionLink} from './motion/PageTransition'
import ParallaxLayer from './motion/ParallaxLayer'
export type Project={slug:string;name:string;description:string;art:string;url?:string}
export default function ProjectRows({projects,mode}:{projects:Project[];mode:'cases'|'sites'}){
 const ref=useRef<HTMLDivElement>(null)
 const {contextSafe}=useGSAP(()=>{const mm=gsap.matchMedia();mm.add('(prefers-reduced-motion: no-preference)',()=>{gsap.utils.toArray<HTMLElement>('.project-row').forEach((row,i)=>{gsap.fromTo(row.querySelector('.project-title'),{xPercent:i%2?8:-8},{xPercent:0,ease:'none',scrollTrigger:{trigger:row,start:'top bottom',end:'center center',scrub:.6}});gsap.fromTo(row.querySelector('.row-line'),{scaleX:0},{scaleX:1,scrollTrigger:{trigger:row,start:'top 95%',end:'top 55%',scrub:true}})})});return()=>mm.revert()},{scope:ref})
 const hover=contextSafe((row:HTMLElement,enter:boolean)=>{if(!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;gsap.to(row.querySelector('.project-arrow'),{x:enter?7:0,y:enter?-7:0,duration:.25,overwrite:true});gsap.to(row.querySelector('.project-overlay'),{opacity:enter?.12:0,duration:.3,overwrite:true})})
 return <div ref={ref} className={'project-list '+mode}>{projects.map((p,i)=><article key={p.slug} className={'project-row row-'+i} onPointerEnter={e=>hover(e.currentTarget,true)} onPointerLeave={e=>hover(e.currentTarget,false)}><ParallaxLayer className="project-art"><img src={p.art} alt="" loading="lazy"/></ParallaxLayer><div className="project-overlay"/><div className="row-line"/>{mode==='sites'&&p.url?<a className="project-link" href={p.url} target="_blank" rel="noreferrer"><h2 className="project-title">{p.name}</h2><p>{p.description}</p><span className="project-index">0{i+1} / 04</span><span className="project-arrow" aria-hidden="true"><ArrowIcon/></span></a>:<TransitionLink href={'/cases/'+p.slug} className="project-link"><h2 className="project-title">{p.name}</h2><p>{p.description}</p><span className="project-index">0{i+1} / 04</span><span className="project-arrow" aria-hidden="true"><ArrowIcon/></span></TransitionLink>}</article>)}</div>
}
