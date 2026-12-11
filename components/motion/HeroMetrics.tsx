'use client'
import {useEffect,useState} from 'react'
import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'
import './hero-metrics.css'

// Sum only explicitly monthly lead counts; do not combine lifetime and monthly totals.
const monthly=performanceCases.flatMap(c=>c.metrics).filter(m=>m.label==='лідів / міс.').reduce((sum,m)=>sum+Number(m.value.replace(/[^0-9]/g,'')),0)
const totalCases=new Set([...performanceCases,...projects].map(c=>c.slug)).size
function formatTime(seconds:number){
 const minutes=Math.floor(seconds/60)
 return String(minutes).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0')
}
export default function HeroMetrics(){
 const [seconds,setSeconds]=useState(0)
 const [reduced,setReduced]=useState(false)
 useEffect(()=>{
  const media=window.matchMedia('(prefers-reduced-motion: reduce)')
  let elapsed=0,started:number|null=null,interval:ReturnType<typeof setInterval>|null=null
  const now=()=>performance.now()
  const tick=()=>setSeconds(Math.floor((elapsed+(started===null?0:now()-started))/1000))
  const stop=()=>{if(started!==null){elapsed+=now()-started;started=null}if(interval!==null){clearInterval(interval);interval=null}tick()}
  const sync=()=>{
   setReduced(media.matches)
   if(document.hidden||media.matches){stop();return}
   if(started!==null)return
   started=now();tick();interval=setInterval(tick,250)
  }
  document.addEventListener('visibilitychange',sync)
  media.addEventListener('change',sync)
  sync()
  return()=>{if(interval!==null)clearInterval(interval);document.removeEventListener('visibilitychange',sync);media.removeEventListener('change',sync)}
 },[])
 return <div className="pts-hero-metrics pts-general-metrics" aria-label="Загальні показники PTS Cooperation">
  <div><AnimatedMetric value={monthly.toLocaleString('uk-UA')+'+'}/><span>лідів / міс.<br/>за опублікованими результатами</span></div>
  <div><AnimatedMetric value={String(totalCases)}/><span>опублікованих<br/>кейсів</span></div>
  <div><strong className="pts-visit-clock" aria-live="off"><span className="pts-visit-digits" key={seconds}>{reduced?'LIVE':formatTime(seconds)}</span></strong><span>{reduced?'Активний візит':'час вашого візиту'}<br/><i className="pts-visit-dot" aria-hidden="true"/> {reduced?'Онлайн':'хв : сек · LIVE'}</span></div>
 </div>
}
