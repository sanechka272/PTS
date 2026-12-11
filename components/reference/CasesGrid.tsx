'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef,useState} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'
import {TransitionLink} from '@/components/motion/PageTransition'
import {MetricSet} from './ReferenceParts'
const cardArt:Record<string,string>={'cyprus-real-estate':'/redesign/catalog-villa.webp','the-camp':'/portfolio/gallery/the-camp-hero.jpg','aqua-crystal':'/portfolio/gallery/aqua-crystal-hero.jpg','mk-invest':'/portfolio/gallery/mk-invest-hero.jpg','cottage-town':'/redesign/catalog-houses.webp','renovation-usa':'/redesign/catalog-renovation.webp','reset-clinic':'/redesign/catalog-reception.webp'}
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({slug:p.slug,name:p.name,category:p.slug==='mk-invest'?'E-commerce':'Інші',geo:'',description:p.description,metrics:[],art:p.art,illustration:true}))]
const categories=['Усі кейси','Нерухомість','Будівництво','Клініки / Б’юті','Послуги','E-commerce','Інші']
export default function CasesGrid(){
 const [category,setCategory]=useState(categories[0]),[sort,setSort]=useState('results')
 const grid=useRef<HTMLDivElement>(null)
 useGSAP(()=>{
  const el=grid.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const cards=Array.from(el.querySelectorAll<HTMLElement>('.pr-case-card'))
   cards.forEach((card,i)=>{
    const trigger=card.getBoundingClientRect().top<window.innerHeight
    gsap.fromTo(card,{y:20,opacity:.5},{y:0,opacity:1,duration:.6,delay:trigger?Math.min(i*.07,.25):0,ease:'power3.out',clearProps:'transform,opacity',...(trigger?{}:{scrollTrigger:{trigger:card,start:'top 97%',once:true}})})
   })
  })
  const frame=requestAnimationFrame(()=>ScrollTrigger.refresh())
  return()=>{cancelAnimationFrame(frame);mm.revert()}
 },{scope:grid,dependencies:[category,sort],revertOnUpdate:true})
 const filtered=all.filter(p=>category===categories[0]||p.category===category)
 const visible=sort==='name'?[...filtered].sort((a,b)=>a.name.localeCompare(b.name,'uk')):sort==='results'?[...filtered].sort((a,b)=>Number(b.metrics.length>0)-Number(a.metrics.length>0)):filtered
 return <section className="pr-case-catalog" aria-label="Каталог кейсів">
  <div className="pr-filterbar"><div className="pr-filters" role="group" aria-label="Фільтр за нішею">{categories.map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c} ({c===categories[0]?all.length:all.filter(p=>p.category===c).length})</button>)}</div><label className="pr-sort">Сортувати: <select value={sort} onChange={e=>setSort(e.target.value)}><option value="results">За результатами</option><option value="featured">Рекомендовані</option><option value="name">За назвою</option></select></label></div>
  <div ref={grid} className="pr-case-grid" aria-live="polite">{visible.map((p,i)=>{
    const featured=p.slug==='cyprus-real-estate'&&i===0
    const art=cardArt[p.slug]||p.art
    return <TransitionLink key={p.slug} href={'/cases/'+p.slug} className={'pr-case-card'+(featured?' pr-featured':'')} aria-label={'Детальніше: '+p.name}>
     <div className="pr-case-picture"><img src={art} alt="" loading={i<4?'eager':'lazy'} decoding="async"/><span className="pr-case-tag"><i/>{p.category}{p.geo==='США'||p.geo==='Кіпр, ЄС'?' / '+p.geo.replace(', ЄС',''):''}</span>{(cardArt[p.slug]||p.illustration)&&<span className="pr-art-label">Ілюстрація</span>}</div>
     <div className="pr-card-content"><h2>{featured?<>Нерухомість<br/>на Кіпрі</>:p.name}</h2><p>{p.description}</p>{featured?<><MetricSet metrics={p.metrics}/><span className="pr-card-link">Детальніше про кейс <b aria-hidden="true"><ArrowIcon/></b></span></>:<div className="pr-card-bottom">{p.metrics.length>0?<MetricSet metrics={p.metrics}/>:<span className="pr-project-label">Digital-проєкт</span>}<span className="pr-card-arrow" aria-hidden="true"><ArrowIcon/></span></div>}</div>
    </TransitionLink>
  })}</div>
 </section>
}
