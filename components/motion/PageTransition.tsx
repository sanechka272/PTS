'use client'
import Link from 'next/link'
import {usePathname,useRouter} from 'next/navigation'
import {useEffect,useRef,type ReactNode,type ComponentProps} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {MOTION} from '@/lib/motion'
import SharedKingLayer,{beginKingTransition,isKingPair,kingTransitionActive} from './SharedKing'
import './shared-king.css'

let pending=false
let caseCover:HTMLDivElement|null=null
function clearCaseCover(){if(caseCover){gsap.killTweensOf(caseCover);caseCover.remove();caseCover=null}}
let deadline:ReturnType<typeof setTimeout>|undefined
const reset=()=>{
 pending=false;clearTimeout(deadline);deadline=undefined
 const main=document.querySelector('main')
 if(main)gsap.set(main,{clearProps:'opacity,transform,clipPath'})
}
export function TransitionLink({onClick,...props}:ComponentProps<typeof Link>){
 const router=useRouter()
 return <Link {...props} onClick={e=>{
  onClick?.(e)
  if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.currentTarget.hasAttribute('download')||(e.currentTarget.target&&e.currentTarget.target!=='_self'))return
  const url=new URL(e.currentTarget.href)
  if(url.origin!==window.location.origin)return
  // Contact is a real document anchor, not a separate animated page.
  // Bypass the exit animation so route scroll resets cannot swallow it.
  if(url.pathname==='/about'&&url.hash==='#contact'){
   e.preventDefault()
   if(window.location.pathname!==url.pathname||window.location.search!==url.search){
    window.location.assign(url.href)
    return
   }
   const section=document.getElementById('contact')
   if(!section){window.location.assign(url.href);return}
   if(window.location.hash!==url.hash){
    const oldURL=window.location.href
    window.history.pushState(null,'',url.pathname+url.search+url.hash)
    window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL,newURL:url.href}))
   }
   section.scrollIntoView({block:'start',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
   return
  }
  if(url.pathname===window.location.pathname||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return
  if(isKingPair(window.location.pathname,url.pathname)){
   e.preventDefault()
   if(kingTransitionActive())return
   beginKingTransition(window.location.pathname,url.pathname)
   router.push(url.pathname+url.search+url.hash,{scroll:props.scroll})
   return
  }
  const main=document.querySelector('main')
  if(!main)return
  e.preventDefault()
  if(pending)return
  pending=true
  deadline=setTimeout(()=>{clearCaseCover();reset()},MOTION.deadline)
  const navigate=()=>{try{router.push(url.pathname+url.search+url.hash,{scroll:props.scroll})}catch{reset();window.location.assign(url.href)}}
  if(e.currentTarget.dataset.caseEntry==='true'&&window.location.pathname==='/cases'&&url.pathname.startsWith('/cases/')){
   const link=e.currentTarget,rect=link.getBoundingClientRect(),image=link.querySelector('img[data-case-transition-art]')
   clearCaseCover()
   if(image){
    const cover=document.createElement('div');caseCover=cover;cover.setAttribute('aria-hidden','true')
    Object.assign(cover.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',zIndex:'99999',overflow:'hidden',borderRadius:getComputedStyle(link).borderRadius,background:'#111',pointerEvents:'none'})
    const clone=image.cloneNode(true) as HTMLImageElement;Object.assign(clone.style,{position:'absolute',inset:'0',width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1) brightness(.8)'})
    cover.appendChild(clone);document.body.appendChild(cover)
    gsap.to(cover,{left:0,top:0,width:window.innerWidth,height:window.innerHeight,borderRadius:0,duration:.72,ease:'power4.inOut',onComplete:navigate})
    return
   }
  }
  gsap.to(main,{y:-20,opacity:0,clipPath:'inset(0 0 100% 0)',duration:MOTION.exit,ease:MOTION.easeIn,onComplete:navigate})
 }}/>
}
export default function PageTransition({children}:{children:ReactNode}){
 const pathname=usePathname(),scope=useRef<HTMLDivElement>(null),previous=useRef(pathname)
 useGSAP(()=>{
  let alive=true
  const main=scope.current?.querySelector('main')
  if(previous.current!==pathname){
   const shared=isKingPair(previous.current,pathname)
   previous.current=pathname
   const cover=caseCover
   reset()
   if(cover){gsap.to(cover,{opacity:0,duration:.6,ease:'power2.out',onComplete:()=>{if(caseCover===cover)clearCaseCover()}})}
   if(!cover&&!shared&&main&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    gsap.fromTo(main,{opacity:0,y:16,clipPath:'inset(100% 0 0 0)'},{opacity:1,y:0,clipPath:'inset(0% 0 0 0)',duration:MOTION.enter,ease:MOTION.easeOut,clearProps:'opacity,transform,clipPath',onComplete:()=>ScrollTrigger.refresh()})
   }
  }
  const refresh=()=>{if(alive)ScrollTrigger.refresh()}
  const frame=requestAnimationFrame(refresh)
  document.fonts.ready.then(refresh).catch(()=>{})
  return()=>{alive=false;cancelAnimationFrame(frame)}
 },{scope,dependencies:[pathname],revertOnUpdate:true})
 useEffect(()=>()=>{clearTimeout(deadline);pending=false;clearCaseCover();const main=scope.current?.querySelector('main');if(main)gsap.killTweensOf(main)},[])
 return <div ref={scope}>{children}<SharedKingLayer/></div>
}
