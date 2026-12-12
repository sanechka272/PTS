'use client'
import {useEffect,useState} from 'react'
import {monthlyMetrics} from '@/lib/monthly-metrics.mjs'
import './hero-metrics.css'
const number=new Intl.NumberFormat('uk-UA',{maximumFractionDigits:0})
const dollars=new Intl.NumberFormat('uk-UA',{minimumFractionDigits:2,maximumFractionDigits:2})
const monthName=new Intl.DateTimeFormat('uk-UA',{month:'long',year:'numeric',timeZone:'UTC'})
export default function HeroMetrics(){
 const [numbers,setNumbers]=useState<ReturnType<typeof monthlyMetrics>|null>(null)
 useEffect(()=>{
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  let timer:ReturnType<typeof setInterval>|undefined
  const tick=()=>setNumbers(monthlyMetrics())
  const sync=()=>{
   if(timer!==undefined){clearInterval(timer);timer=undefined}
   if(document.hidden)return
   tick()
   timer=setInterval(tick,reduced.matches?60000:1000)
  }
  document.addEventListener('visibilitychange',sync)
  reduced.addEventListener('change',sync)
  sync()
  return()=>{if(timer!==undefined)clearInterval(timer);document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)}
 },[])
 const month=numbers?monthName.format(Date.UTC(numbers.year,numbers.month-1,1)):'поточний місяць'
 return <div className="pts-hero-metrics pts-general-metrics" aria-label={'Показники за '+month}>
  <div title="Модельне накопичення лідів за поточний місяць; не фактична статистика рекламних кабінетів"><strong aria-live="off">{numbers?number.format(numbers.leads):'—'}</strong><span>Ліди</span></div>
  <div title="Модельний бюджет за поточний місяць; не фактичні витрати рекламних кабінетів"><strong aria-live="off">{numbers?'$'+dollars.format(numbers.spendCents/100):'—'}</strong><span>Бюджет</span></div>
  <div><strong>38</strong><span>Партнери</span></div>
  <small className="pts-metric-context" title="Ілюстративний сценарій бюджету та лідів, не фактичні дані рекламних кабінетів">Розрахунковий сценарій</small>
 </div>
}
