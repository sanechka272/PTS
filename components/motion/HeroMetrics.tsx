'use client'
import {useEffect,useState} from 'react'
import {performanceCases} from '@/lib/performance-cases'
import './hero-metrics.css'

const count=(value:string)=>Number(value.replace(/[^0-9.]/g,''))
const metrics=performanceCases.flatMap(c=>c.metrics.filter(m=>m.label==='лідів'||m.label==='лідів / міс.'))
const leads=metrics.reduce((sum,m)=>sum+count(m.value),0)
const monthly=metrics.filter(m=>m.label==='лідів / міс.').reduce((sum,m)=>sum+count(m.value),0)
const budget=performanceCases.reduce((sum,c)=>{
 const total=c.metrics.find(m=>m.label==='лідів')
 const cpl=c.metrics.find(m=>m.label==='CPL'&&m.value.startsWith('$'))
 return sum+(total&&cpl?count(total.value)*count(cpl.value):0)
},0)
const format=(n:number)=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')

const initial={leads,monthly,budget:Math.round(budget)}
const sessionKey='pts.hero.metric.motion.v2'
// Illustrative animation only. Never presented as live advertising-account data.
function sample(elapsedSeconds:number){
 const t=Math.max(0,elapsedSeconds)
 return {leads:initial.leads+Math.floor(t/2),monthly:initial.monthly+Math.floor(t/5),budget:initial.budget+Math.floor(t*5)}
}
export default function HeroMetrics(){
 const [numbers,setNumbers]=useState(initial)
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  let started=Date.now()
  try{
   const saved=Number(sessionStorage.getItem(sessionKey))
   if(Number.isFinite(saved)&&saved>0&&saved<=started)started=saved
   else sessionStorage.setItem(sessionKey,String(started))
  }catch{}
  let timer:ReturnType<typeof setInterval>|undefined
  let elapsed=0
  const tick=()=>{
   elapsed=Math.max(elapsed,(Date.now()-started)/1000)
   setNumbers(sample(elapsed))
  }
  const stop=()=>{if(timer!==undefined){clearInterval(timer);timer=undefined}}
  const sync=()=>{
   stop()
   if(reduced.matches||document.hidden)return
   tick()
   timer=setInterval(tick,200)
  }
  document.addEventListener('visibilitychange',sync)
  reduced.addEventListener('change',sync)
  sync()
  return()=>{stop();document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)}
 },[])
 return <div className="pts-hero-metrics pts-general-metrics" aria-label="Демонстраційна симуляція динаміки показників" title="Анімована симуляція показників, не дані рекламних кабінетів.">
  <div><strong aria-live="off">{format(numbers.leads)}+</strong><span>Ліди</span></div>
  <div><strong aria-live="off">{format(numbers.monthly)}+</strong><span>Лідів / міс.</span></div>
  <div><strong aria-live="off">≈ ${format(numbers.budget)}</strong><span>Бюджет</span></div>
 </div>
}
