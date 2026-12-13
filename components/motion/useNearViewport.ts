'use client'
import {useEffect,useState,type RefObject} from 'react'

// Keep server HTML and content available. Only defer animation setup.
export default function useNearViewport(ref:RefObject<HTMLElement|null>,margin='320px'){
 const [near,setNear]=useState(false)
 useEffect(()=>{
  if(near)return
  const el=ref.current
  if(!el||typeof IntersectionObserver==='undefined'){setNear(true);return}
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    observer.disconnect()
    setNear(true)
   }
  },{rootMargin:margin})
  observer.observe(el)
  return()=>observer.disconnect()
 },[ref,margin,near])
 return near
}
