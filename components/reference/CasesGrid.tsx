'use client'
import {useState} from 'react'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'
import {TransitionLink} from '@/components/motion/PageTransition'
import {MetricSet} from './ReferenceParts'
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({slug:p.slug,name:p.name,category:'Інші',geo:'',description:p.description,metrics:[],art:p.art,illustration:true}))]
const categories=['Усі кейси','Нерухомість','Будівництво','Клініки / Б’юті','Послуги','Інші']
export default function CasesGrid(){
 const [category,setCategory]=useState(categories[0]),[sort,setSort]=useState('featured')
 const filtered=all.filter(p=>category===categories[0]||p.category===category)
 const visible=sort==='name'?[...filtered].sort((a,b)=>a.name.localeCompare(b.name,'uk')):filtered
 return <section className="pr-case-catalog" aria-label="Каталог кейсів">
  <div className="pr-filterbar"><div className="pr-filters" role="group" aria-label="Фільтр за нішею">{categories.map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c} ({c===categories[0]?all.length:all.filter(p=>p.category===c).length})</button>)}</div><label className="pr-sort">Сортувати: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Рекомендовані</option><option value="name">За назвою</option></select></label></div>
  <div className="pr-case-grid" aria-live="polite">{visible.map((p,i)=><TransitionLink key={p.slug} href={'/cases/'+p.slug} className={'pr-case-card'+(i===0?' pr-featured':'')}><div className="pr-case-picture"><img src={p.art} alt="" loading={i===0?'eager':'lazy'}/><span className="pr-case-tag"><i/>{p.category}{p.geo?' / '+p.geo:''}</span>{'illustration'in p&&p.illustration&&<span className="pr-art-label">Ілюстрація</span>}</div><div className="pr-card-content"><h2>{p.name}</h2><p>{p.description}</p>{p.metrics.length>0&&<MetricSet metrics={p.metrics}/>}<span className="pr-card-link">Детальніше про кейс <b aria-hidden="true">↗</b></span></div></TransitionLink>)}</div>
 </section>
}
