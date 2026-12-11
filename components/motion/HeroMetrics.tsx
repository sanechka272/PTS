import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'
import './hero-metrics.css'

const leadMetrics=performanceCases.flatMap(c=>c.metrics.filter(m=>m.label==='лідів'||m.label==='лідів / міс.'))
const count=(value:string)=>Number(value.replace(/[^0-9]/g,''))
// A lower bound across distinct projects: a reported total plus one reported month
// from each monthly case. Not an all-time agency total or a shared reporting period.
const minimumLeads=leadMetrics.reduce((sum,m)=>sum+count(m.value),0)
const monthly=leadMetrics.filter(m=>m.label==='лідів / міс.').reduce((sum,m)=>sum+count(m.value),0)
const totalCases=new Set([...performanceCases,...projects].map(c=>c.slug)).size
const format=(n:number)=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+'+'
export default function HeroMetrics(){
 return <div className="pts-hero-metrics pts-general-metrics" aria-label="Загальні показники за опублікованими кейсами PTS Cooperation">
  <div><AnimatedMetric value={format(minimumLeads)} repeatMs={12000} durationMs={3000}/><span>лідів · щонайменше<br/>за опублікованими кейсами</span></div>
  <div><AnimatedMetric value={format(monthly)} repeatMs={12000} durationMs={3000}/><span>лідів / міс.<br/>за двома проєктами</span></div>
  <div><AnimatedMetric value={String(totalCases)} durationMs={1800}/><span>опублікованих<br/>кейсів</span></div>
 </div>
}
