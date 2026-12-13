'use client'
import {useEffect,useRef,useState,type CSSProperties} from 'react'

// Only actual numeric metrics count up; keep prefixes, grouping and decimal precision.
function parseMetric(value:string){
 const match=value.match(/^((?:≈ )?[$€£+−×-]?)(\d+(?:[ \u00a0\u202f]\d{3})*)(?:([.,])(\d+))?([+%×]?)$/)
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
export default function AnimatedMetric({value,repeatMs=0,durationMs=1550}:{value:string;repeatMs?:number;durationMs?:number}){
 const root=useRef<HTMLElement>(null)
 const [display,setDisplay]=useState(value)
 const numeric=parseMetric(value)
 useEffect(()=>{
  const el=root.current,parsed=parseMetric(value)
  setDisplay(value)
  if(!el||!parsed||parsed.target===0)return
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let visible=false,played=false,running=false,frame=0,timer:ReturnType<typeof setTimeout>|null=null
  const duration=Math.max(250,durationMs)
  const canPlay=()=>visible&&!document.hidden&&!media.matches&&document.documentElement.getAttribute('data-pts-intro')!=='pending'
  function cancel(){cancelAnimationFrame(frame);frame=0;if(timer!==null){clearTimeout(timer);timer=null}running=false;setDisplay(value)}
  function start(){
   if(!canPlay()||running||timer!==null||(played&&!repeatMs))return
   running=true;played=true
   let begin:number|null=null
   setDisplay(parsed!.format(0))
   const tick=(now:number)=>{
    if(!canPlay()){cancel();return}
    if(begin===null)begin=now
    const t=Math.min(1,(now-begin)/duration)
    const eased=1-Math.pow(1-t,2)
    setDisplay(t===1?value:parsed!.format(parsed!.target*eased))
    if(t<1){frame=requestAnimationFrame(tick);return}
    frame=0;running=false
    if(repeatMs>0&&canPlay())timer=setTimeout(()=>{timer=null;start()},Math.max(1500,repeatMs-duration))
   }
   frame=requestAnimationFrame(tick)
  }
  const sync=()=>{if(canPlay())start();else cancel()}
  const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{
   visible=entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.25)
   sync()
  },{threshold:[0,.25]}):null
  const intro=new MutationObserver(sync)
  media.addEventListener('change',sync)
  document.addEventListener('visibilitychange',sync)
  intro.observe(document.documentElement,{attributes:true,attributeFilter:['data-pts-intro']})
  if(observer)observer.observe(el);else{visible=true;sync()}
  return()=>{cancelAnimationFrame(frame);if(timer!==null)clearTimeout(timer);observer?.disconnect();intro.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync)}
 },[value,repeatMs,durationMs])
 if(!numeric)return <strong>{value}</strong>
 const cell:CSSProperties={gridArea:'1 / 1',display:'block',font:'inherit',color:'inherit',margin:0,letterSpacing:'inherit',lineHeight:'inherit',whiteSpace:'nowrap'}
 return <strong ref={root} style={{fontVariantNumeric:'tabular-nums'}}><span style={{position:'absolute',width:1,height:1,padding:0,margin:-1,overflow:'hidden',clip:'rect(0,0,0,0)',whiteSpace:'nowrap',border:0}}>{value}</span><span aria-hidden="true" style={{display:'inline-grid',font:'inherit',color:'inherit',margin:0,lineHeight:'inherit',letterSpacing:'inherit',verticalAlign:'baseline'}}><span style={{...cell,visibility:'hidden'}}>{value}</span><span style={cell}>{display}</span></span></strong>
}
