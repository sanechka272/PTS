import AnimatedMetric from '@/components/motion/AnimatedMetric'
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
export default function HeroMetrics(){
 return <div className="pts-hero-metrics pts-general-metrics" aria-label="Показники PTS Cooperation">
  <div><AnimatedMetric value={format(leads)+'+'} durationMs={3500}/><span>Ліди</span></div>
  <div><AnimatedMetric value={format(monthly)+'+'} durationMs={3500}/><span>Лідів / міс.</span></div>
  <div><AnimatedMetric value={'≈ $'+format(budget)} durationMs={3500}/><span>Бюджет</span></div>
 </div>
}
