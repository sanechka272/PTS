'use client'
import {useRef,type RefObject} from 'react'
import {gsap,useGSAP} from '@/lib/gsap'
import {galleryExtras} from '@/lib/gallery-extras'
import type {WebsitePortfolioProject} from '@/lib/website-portfolio'

export default function ProjectGallery({project,scrollRef}:{project:WebsitePortfolioProject;scrollRef:RefObject<HTMLDivElement|null>}){
 const content=useRef<HTMLDivElement>(null)
 const images=[project.galleryHero,project.galleryDetail,...(galleryExtras[project.slug]??[])].filter((src):src is string=>Boolean(src))
 useGSAP(()=>{
  const el=scrollRef.current,inner=content.current
  if(!el||!inner)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference) and (min-width:769px)',()=>{
   let target=el.scrollTop,tween:gsap.core.Tween|null=null,frame=0
   const state={y:el.scrollTop}
   const frames=Array.from(inner.querySelectorAll<HTMLElement>('.ref-gallery-frame'))
   const setters=frames.map(node=>({y:gsap.quickSetter(node,'y','px'),scale:gsap.quickSetter(node,'scale')}))
   const render=()=>{
    frame=0
    if(!el.clientHeight)return
    const rect=el.getBoundingClientRect()
    frames.forEach((node,i)=>{
     const top=node.offsetTop-el.scrollTop
     const middle=top+node.offsetHeight/2
     const distance=(middle-el.clientHeight*.5)/Math.max(1,el.clientHeight)
     const amount=gsap.utils.clamp(-1,1,distance)
     setters[i].y(amount*12)
     setters[i].scale(1-Math.min(1,Math.abs(distance))*.018)
    })
   }
   const queue=()=>{if(!frame)frame=requestAnimationFrame(render)}
   const cancel=()=>{tween?.kill();tween=null;target=el.scrollTop;state.y=target}
   const onWheel=(e:WheelEvent)=>{
    if(e.ctrlKey||e.metaKey||!e.cancelable||Math.abs(e.deltaX)>Math.abs(e.deltaY))return
    const factor=e.deltaMode===1?16:e.deltaMode===2?el.clientHeight:1
    if(!tween?.isActive()){target=el.scrollTop;state.y=target}
    const max=Math.max(0,el.scrollHeight-el.clientHeight)
    if(!max)return
    e.preventDefault()
    target=gsap.utils.clamp(0,max,target+e.deltaY*factor)
    tween?.kill()
    tween=gsap.to(state,{y:target,duration:.58,ease:'power3.out',overwrite:true,onUpdate:()=>{el.scrollTop=state.y;queue()},onComplete:()=>{tween=null;target=el.scrollTop;state.y=target}})
   }
   const scroll=()=>{if(!tween?.isActive()){target=el.scrollTop;state.y=target}queue()}
   const resize=new ResizeObserver(queue);resize.observe(el);resize.observe(inner)
   el.addEventListener('wheel',onWheel,{passive:false})
   el.addEventListener('scroll',scroll,{passive:true})
   el.addEventListener('pointerdown',cancel,{passive:true})
   el.addEventListener('touchstart',cancel,{passive:true})
   el.addEventListener('keydown',cancel)
   queue()
   return()=>{cancel();cancelAnimationFrame(frame);resize.disconnect();el.removeEventListener('wheel',onWheel);el.removeEventListener('scroll',scroll);el.removeEventListener('pointerdown',cancel);el.removeEventListener('touchstart',cancel);el.removeEventListener('keydown',cancel);frames.forEach(n=>{n.style.transform=''})}
  })
  return()=>mm.revert()
 },{scope:content,dependencies:[project.slug],revertOnUpdate:true})
 return <div ref={scrollRef} className="ref-project-gallery" data-lenis-prevent tabIndex={0} aria-label={'Галерея сайту '+project.name}>
  <div ref={content} className="ref-gallery-content">
   {images.length?images.map((src,i)=><figure key={src} className="ref-gallery-frame"><img src={src} alt={project.name+' — '+(i===0?'головна сторінка':'секція '+(i+1))} width={1600} height={1000} decoding="async" loading={i===0?'eager':'lazy'} fetchPriority={i===0?'high':'auto'}/></figure>):<div className="ref-portfolio-gallery-note">Прев’ю проєкту тимчасово недоступне. Перейдіть на сайт за посиланням нижче.</div>}
   <a className="ref-gallery-visit" href={project.url} target="_blank" rel="noreferrer">ВІДКРИТИ ВЕБСАЙТ ↗</a>
  </div>
 </div>
}
