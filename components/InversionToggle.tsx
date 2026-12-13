'use client'
import {useEffect,useState} from 'react'
const STORAGE_KEY='pts-inversion-v1'
const ATTRIBUTE='data-pts-inverted'

function apply(value:boolean){
 if(value)document.documentElement.setAttribute(ATTRIBUTE,'true')
 else document.documentElement.removeAttribute(ATTRIBUTE)
}

export default function InversionToggle(){
 const [inverted,setInverted]=useState(false)
 useEffect(()=>{
  const sync=()=>setInverted(document.documentElement.getAttribute(ATTRIBUTE)==='true')
  sync()
  const storage=(event:StorageEvent)=>{
   if(event.key!==STORAGE_KEY&&event.key!==null)return
   let value=false
   try{value=localStorage.getItem(STORAGE_KEY)==='on'}catch{}
   apply(value);setInverted(value)
  }
  const observer=new MutationObserver(sync)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:[ATTRIBUTE]})
  window.addEventListener('storage',storage)
  return()=>{observer.disconnect();window.removeEventListener('storage',storage)}
 },[])
 const toggle=()=>{
  const next=document.documentElement.getAttribute(ATTRIBUTE)!=='true'
  apply(next);setInverted(next)
  try{localStorage.setItem(STORAGE_KEY,next?'on':'off')}catch{}
 }
 return <button type="button" className="pts-inversion-toggle" aria-label="Режим інверсії" aria-pressed={inverted} title={inverted?'Вимкнути інверсію':'Увімкнути інверсію'} onClick={toggle}>
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6"/><path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor"/></svg>
  <span>INVERT {inverted?'ON':'OFF'}</span>
 </button>
}
