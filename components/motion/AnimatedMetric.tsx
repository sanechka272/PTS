'use client'
import {useEffect,useRef,useState,type CSSProperties} from 'react'

// Only actual numeric metrics count up; keep prefixes, grouping and decimal precision.
function parseMetric(value:string){
 const match=value.match(/^([$€£+−×-]?)(\d+(?:[ \u00a0\u202f]\d{3})*)(?:([.,])(\d+))?([+%×]?)$/)
 if(!match)return null
 const [,prefix,whole,separator,fraction,suffix]=match
 const target=Number(whole.replace(/\s/g,'')+(fraction?'.'+fraction:''))
 if(!Number.isFinite(target))return null
 const group=whole.match(/[ \u00a0\u202f]/)?.[0]
 const decimals=fraction?.length??0
 return {target,format:(n:number)=>{
  const [integer,decimal]=n.toFixed(decimals).split('.')
  return prefix+(group?integer.replace(/\B(?=(\d{3})+(?!\d))/g,group):integer)+(decimals?(separator||'.')+decimal:'')+suffix
 }}
}
export default function AnimatedMetric({value}:{value:string}){
 const root=useRef<HTMLElement>(null)
 const [display,setDisplay]=useState(value)
 const numeric=parseMetric(value)
 useEffect(()=>{
  const el=root.current,parsed=parseMetric(value)
  setDisplay(value)
  if(!el||!parsed||parsed.target===0)return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  if(media.matches)return
  let visible=false,started=false,frame=0,begin:number|null=null
  const duration=1550
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
   visible=entries.some(e=>e.isIntersecting)
   start()
  },{threshold:.25}):null
  const intro=new MutationObserver(()=>start())
  function start(){
   if(started||!visible||document.documentElement.getAttribute('data-pts-intro')==='pending'||media.matches)return
   started=true;observer?.disconnect();intro.disconnect()
   setDisplay(parsed!.format(0))
   const tick=(now:number)=>{
    if(begin===null)begin=now
    const t=Math.min(1,(now-begin)/duration)
    const eased=1-Math.pow(1-t,3)
    setDisplay(t===1?value:parsed!.format(parsed!.target*eased))
    if(t<1)frame=requestAnimationFrame(tick)
   }
   frame=requestAnimationFrame(tick)
  }
  const preference=()=>{if(media.matches){cancelAnimationFrame(frame);started=true;observer?.disconnect();intro.disconnect();setDisplay(value)}}
  media.addEventListener('change',preference)
  intro.observe(document.documentElement,{attributes:true,attributeFilter:['data-pts-intro']})
  if(observer)observer.observe(el);else{visible=true;start()}
  return()=>{cancelAnimationFrame(frame);observer?.disconnect();intro.disconnect();media.removeEventListener('change',preference)}
 },[value])
 if(!numeric)return <strong>{value}</strong>
 const cell:CSSProperties={gridArea:'1 / 1',display:'block',font:'inherit',color:'inherit',margin:0,letterSpacing:'inherit',lineHeight:'inherit',whiteSpace:'nowrap'}
 return <strong ref={root} aria-label={value} style={{fontVariantNumeric:'tabular-nums'}}><span aria-hidden="true" style={{display:'inline-grid',font:'inherit',color:'inherit',margin:0,lineHeight:'inherit',letterSpacing:'inherit',verticalAlign:'baseline'}}><span style={{...cell,visibility:'hidden'}}>{value}</span><span style={cell}>{display}</span></span></strong>
}
