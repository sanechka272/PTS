'use client'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { createContext, useContext, useRef, type ReactNode, type MouseEvent, type ComponentProps } from 'react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
const Navigation = createContext<(href:string)=>void>(()=>{})
export function TransitionLink({href,onClick,...props}:Omit<ComponentProps<typeof Link>,'href'>&{href:string}) {
  const navigate=useContext(Navigation)
  function click(e:MouseEvent<HTMLAnchorElement>){
    onClick?.(e)
    if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||props.target==='_blank'||props.download||!href.startsWith('/')||href.startsWith('//')||href.includes('#'))return
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || new URL(href,location.href).pathname===location.pathname)return
    e.preventDefault();navigate(href)
  }
  return <Link href={href} onClick={click} {...props}/>
}
export default function PageTransition({children}:{children:ReactNode}){
 const router=useRouter(), pathname=usePathname()
 const scope=useRef<HTMLDivElement>(null), curtain=useRef<HTMLDivElement>(null), busy=useRef(false), previous=useRef(pathname), timeout=useRef<number|undefined>(undefined)
 const {contextSafe}=useGSAP(()=>()=>{window.clearTimeout(timeout.current)}, {scope})
 const release=contextSafe(()=>{
   gsap.to(curtain.current,{clipPath:'inset(0 0 100% 0)',duration:.6,ease:'power4.inOut',overwrite:true,onComplete:()=>{busy.current=false;gsap.set(curtain.current,{visibility:'hidden',clipPath:'inset(100% 0 0 0)'})}})
 })
 const navigate=contextSafe((href:string)=>{
   if(busy.current)return
   busy.current=true
   gsap.set(curtain.current,{visibility:'visible',clipPath:'inset(100% 0 0 0)'})
   gsap.to(curtain.current,{clipPath:'inset(0% 0 0 0)',duration:.5,ease:'power4.inOut',onComplete:()=>{
     router.push(href,{scroll:false})
     timeout.current=window.setTimeout(()=>{if(busy.current) release()},5000)
   }})
 })
 useGSAP(()=>{
   if(previous.current===pathname)return
   previous.current=pathname
   window.clearTimeout(timeout.current)
   if(!window.location.hash){window.scrollTo(0,0);window.dispatchEvent(new Event('pts:scroll-reset'))}
   let live=true
   const frame=requestAnimationFrame(()=>{if(!live)return;ScrollTrigger.refresh();if(window.location.hash){const anchor=document.getElementById(decodeURIComponent(window.location.hash.slice(1)));anchor?.scrollIntoView()}if(busy.current) release()})
   document.fonts.ready.then(()=>{if(live)ScrollTrigger.refresh()})
   return()=>{live=false;cancelAnimationFrame(frame)}
 },{scope,dependencies:[pathname]})
 return <Navigation.Provider value={navigate}><div ref={scope}>{children}<div ref={curtain} className="page-curtain" aria-hidden="true"><span>PTS<span className="dot">.</span></span></div></div></Navigation.Provider>
}
