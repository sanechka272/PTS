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
const format=(n:number)=>String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ')
const base={leads,monthly,budget}
// Deliberately illustrative motion, not a feed from advertising accounts.
function displayAt(ms:number){
 const progress=Math.min(1,ms/2800)
 const entrance=1-Math.pow(1-progress,3)
 const active=Math.max(0,ms-2800)/1000
 return {
  leads:Math.floor(leads*entrance)+Math.floor(active/2.5),
  monthly:Math.floor(monthly*entrance)+Math.floor(active/7.5),
  budget:Math.floor(budget*entrance+active*5.12)
 }
}
export default function HeroMetrics(){
 const [numbers,setNumbers]=useState(base)
 useEffect(()=>{
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  let elapsed=0,started:number|null=null,timer:ReturnType<typeof setInterval>|null=null
  const introReady=()=>document.documentElement.getAttribute('data-pts-intro')!=='pending'
  const tick=()=>setNumbers(displayAt(elapsed+(started===null?0:performance.now()-started)))
  const pause=()=>{
   if(started!==null){elapsed+=performance.now()-started;started=null}
   if(timer!==null){clearInterval(timer);timer=null}
  }
  const sync=()=>{
   if(motion.matches){pause();setNumbers(base);return}
   if(document.hidden||!introReady()){pause();return}
   if(started!==null)return
   started=performance.now();tick();timer=setInterval(tick,160)
  }
  const observer=new MutationObserver(sync)
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-pts-intro']})
  document.addEventListener('visibilitychange',sync)
  motion.addEventListener('change',sync)
  sync()
  return()=>{pause();observer.disconnect();document.removeEventListener('visibilitychange',sync);motion.removeEventListener('change',sync)}
 },[])
 return <div className="pts-hero-metrics-wrap">
  <div className="pts-hero-metrics pts-general-metrics" aria-label="Ілюстративна динаміка показників PTS Cooperation">
   <div><strong aria-live="off">{format(numbers.leads)}+</strong><span>Ліди</span></div>
   <div><strong aria-live="off">{format(numbers.monthly)}+</strong><span>Лідів / міс.</span></div>
   <div><strong aria-live="off">${format(numbers.budget)}</strong><span>Бюджет</span></div>
  </div>
  <small className="pts-metric-demo">Демонстраційна динаміка · бюджет розрахунковий</small>
 </div>
}
