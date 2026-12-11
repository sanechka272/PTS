import {notFound} from 'next/navigation'
import {projects} from '@/lib/projects'
import {performanceCases} from '@/lib/performance-cases'
import {caseEditorial} from '@/lib/case-editorial'
import CaseMotion from '@/components/reference/CaseMotion'
import {CaseHeroMedia,CaseGallery} from '@/components/reference/CaseMedia'
import {ReferenceButton,MetricSet} from '@/components/reference/ReferenceParts'
import {TransitionLink} from '@/components/motion/PageTransition'
import '../../pts-reference.css'
import '../motion.css'
import './editorial.css'
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({...p,category:'Digital',geo:'',metrics:[],task:p.description,illustration:true}))]
export function generateStaticParams(){return all.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=all.find(x=>x.slug===slug);return {title:p?.name||'Кейс',description:p?.description}}
export default async function Case({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=all.find(x=>x.slug===slug);if(!p)notFound()
 const i=all.indexOf(p),prev=all[(i+all.length-1)%all.length],next=all[(i+1)%all.length]
 const e=caseEditorial[slug]
 const hero=e?.hero||{src:p.art,alt:p.name,illustration:p.illustration}
 const gallery=e?.gallery||[]
 const images=[hero,...gallery.filter(x=>x.src!==hero.src).slice(0,2)]
 const category=e?.category||p.category
 const results=p.metrics.length?p.metrics:e?.outputs||[]
 const url='url'in p?p.url:undefined
 return <CaseMotion key={slug}><article className="pr-case-detail pr-editorial-detail">
  <header className="pr-detail-hero"><CaseHeroMedia images={images} url={url}/><div className="pr-detail-copy"><TransitionLink className="pr-back" href="/cases">← Усі кейси</TransitionLink><p className="pr-kicker">КЕЙС / {category}{p.geo?' / '+p.geo:''}</p><h1>{p.name}<em>.</em></h1><p className="pr-description">{p.description}</p><div className="pr-detail-facts">{p.geo&&<div><small>ГЕО</small><strong>{p.geo}</strong></div>}<div><small>НІША</small><strong>{category}</strong></div></div></div></header>
  <div className="pr-detail-content pr-editorial-solutions" data-case-reveal><section><h2>Задача</h2><p>{e?.task||p.task}</p></section><section><h2>Рішення</h2><ul>{(e?.solutions||[p.description]).map(s=><li key={s}>{s}</li>)}</ul></section><div className="pr-solution-art" aria-hidden="true"/></div>
  {results.length>0&&<section className="pr-detail-results pr-editorial-results" data-case-reveal><h2>{p.metrics.length?'Результати':'Результат роботи'}</h2><MetricSet metrics={results}/><div className="pr-result-accent" aria-hidden="true"/>{p.metrics.some(m=>m.label==='CPL')&&<p className="pr-result-note">CPL — середня вартість одного ліда.</p>}</section>}
  {!!e?.steps.length&&<section className="pr-editorial-process" data-case-reveal><h2>{e.processLabel||'Процес'}</h2><ol>{e.steps.map((step,index)=><li key={step.title}><span>[0{index+1}]</span><h3>{step.title}</h3><p>{step.text}</p>{index<e.steps.length-1&&<b aria-hidden="true">→</b>}</li>)}</ol></section>}
  {gallery.length>0&&<CaseGallery images={gallery}>{url&&<a className="pr-gallery-site-link" href={url} target="_blank" rel="noopener noreferrer">Відкрити сайт ↗</a>}</CaseGallery>}
  <nav className="pr-case-pagination" aria-label="Інші кейси"><TransitionLink href={'/cases/'+prev.slug}><span>←</span><div><small>Попередній кейс</small><strong>{prev.name}</strong></div></TransitionLink><ReferenceButton href="/about#contact">Обговорити проєкт</ReferenceButton><TransitionLink href={'/cases/'+next.slug}><div><small>Наступний кейс</small><strong>{next.name}</strong></div><span>→</span></TransitionLink></nav>
 </article></CaseMotion>
}
