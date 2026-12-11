import {notFound} from 'next/navigation'
import {projects} from '@/lib/projects'
import {performanceCases} from '@/lib/performance-cases'
import CaseMotion from '@/components/reference/CaseMotion'
import {ReferenceButton,MetricSet} from '@/components/reference/ReferenceParts'
import {TransitionLink} from '@/components/motion/PageTransition'
import '../../pts-reference.css'
import '../motion.css'
const detailArt:Record<string,string>={'cyprus-real-estate':'/redesign/catalog-villa.webp','cottage-town':'/redesign/catalog-houses.webp','renovation-usa':'/redesign/catalog-renovation.webp'}
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({...p,category:'Digital',geo:'',metrics:[],task:p.description,illustration:true}))]
export function generateStaticParams(){return all.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=all.find(x=>x.slug===slug);return {title:p?.name||'Кейс',description:p?.description}}
export default async function Case({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=all.find(x=>x.slug===slug);if(!p)notFound()
 const i=all.indexOf(p),prev=all[(i+all.length-1)%all.length],next=all[(i+1)%all.length]
 return <CaseMotion key={slug}><article className="pr-case-detail">
  <header className="pr-detail-hero"><div className="pr-detail-visual"><img src={detailArt[p.slug]||p.art} alt="" fetchPriority="high"/>{p.illustration&&<span className="pr-art-label">Ілюстративне зображення</span>}</div><div className="pr-detail-copy"><TransitionLink className="pr-back" href="/cases">← Усі кейси</TransitionLink><p className="pr-kicker">КЕЙС / {p.category}{p.geo?' / '+p.geo:''}</p><h1>{p.name}<em>.</em></h1><p className="pr-description">{p.description}</p><div className="pr-detail-facts">{p.geo&&<div><small>ГЕО</small><strong>{p.geo}</strong></div>}<div><small>НІША</small><strong>{p.category}</strong></div></div></div></header>
  <div className="pr-detail-content" data-pr-reveal><section><h2>Задача</h2><p>{p.task}</p></section>{p.metrics.length>0?<section className="pr-detail-results"><h2>Результати</h2><MetricSet metrics={p.metrics}/>{p.metrics.some(m=>m.label==='CPL')&&<p className="pr-result-note">CPL — середня вартість одного ліда.</p>}</section>:<section><h2>Проєкт</h2><p>{p.description}</p>{'url'in p&&p.url&&<a className="pr-button" href={p.url} target="_blank" rel="noopener noreferrer">Відкрити сайт ↗</a>}</section>}</div>
  <nav className="pr-case-pagination" aria-label="Інші кейси"><TransitionLink href={'/cases/'+prev.slug}><span>←</span><div><small>Попередній кейс</small><strong>{prev.name}</strong></div></TransitionLink><ReferenceButton href="/about#contact">Обговорити проєкт</ReferenceButton><TransitionLink href={'/cases/'+next.slug}><div><small>Наступний кейс</small><strong>{next.name}</strong></div><span>→</span></TransitionLink></nav>
 </article></CaseMotion>
}
