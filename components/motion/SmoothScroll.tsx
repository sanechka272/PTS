'use client'
import {useEffect} from 'react'
export default function SmoothScroll(){
 useEffect(()=>{
  const reset=()=>window.scrollTo({top:0,left:0,behavior:'auto'})
  window.addEventListener('pts:scroll-reset',reset)
  return()=>window.removeEventListener('pts:scroll-reset',reset)
 },[])
 return null
}
