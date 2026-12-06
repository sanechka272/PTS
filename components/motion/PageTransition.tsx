'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useRef,type ReactNode,type ComponentProps} from 'react'
import {ScrollTrigger,useGSAP} from '@/lib/gsap'

// Keep native Next.js navigation, prefetching, modified clicks and history.
// No overlay or animation callback can delay or prevent a route change.
export function TransitionLink(props:ComponentProps<typeof Link>){
 return <Link {...props}/>
}

export default function PageTransition({children}:{children:ReactNode}){
 const pathname=usePathname()
 const scope=useRef<HTMLDivElement>(null)
 const previous=useRef(pathname)
 useGSAP(()=>{
  if(previous.current!==pathname){
   previous.current=pathname
   window.dispatchEvent(new Event('pts:route-intro'))
  }
  let alive=true
  const refresh=()=>{if(alive)ScrollTrigger.refresh()}
  const frame=requestAnimationFrame(refresh)
  document.fonts.ready.then(refresh).catch(()=>{})
  return()=>{alive=false;cancelAnimationFrame(frame)}
 },{scope,dependencies:[pathname],revertOnUpdate:true})
 return <div ref={scope}>{children}</div>
}
