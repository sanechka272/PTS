'use client'
import {useEffect,useRef,useState} from 'react'
import ArrowIcon from '@/components/ArrowIcon'
import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {TransitionLink} from '@/components/motion/PageTransition'
import type {CaseImage,CaseStep} from '@/lib/case-editorial'
import {gsap,useGSAP} from '@/lib/gsap'
type Metric={value:string;label:string}
type Neighbor={name:string;slug:string}
type Campaign={name:string;geo:string;leads:number;cpl:number}
type Props={name:string;index:number;summary:string;category:string;geo:string;task:string;solutions:string[];steps:CaseStep[];metrics:Metric[];numericResults:boolean;images:CaseImage[];gallery:CaseImage[];url?:string;previous:Neighbor;next:Neighbor;campaigns?:Campaign[]}
function Analytics({rows}:{rows:Campaign[]}){
 const [mode,setMode]=useState<'cpl'|'leads'>('cpl'),[geo,setGeo]=useState('all')
 const filtered=rows.filter(r=>geo==='all'||r.geo===geo).sort((a,b)=>mode==='cpl'?a.cpl-b.cpl:b.leads-a.leads)
 const max=Math.max(1,...filtered.map(r=>r[mode]))
 return <div className="ic-chart"><div className="ic-chart-controls"><div>{(['cpl','leads'] as const).map(m=><button key={m} aria-pressed={mode===m} onClick={()=>setMode(m)}>{m==='cpl'?'Вартість ліда':'Кількість лідів'}</button>)}</div><label>Географія <select value={geo} onChange={e=>setGeo(e.target.value)}><option value="all">Усі</option>{Array.from(new Set(rows.map(r=>r.geo))).map(g=><option key={g}>{g}</option>)}</select></label></div><div key={mode+geo} className="ic-chart-bars">{filtered.map(r=><div className="ic-chart-row" key={r.name}><span>{r.name}</span><div><i style={{width:(r[mode]/max*100)+'%'}}/></div><b>{mode==='cpl'?'$'+r.cpl.toFixed(2):r.leads.toLocaleString('uk-UA')}</b></div>)}</div><p>Порівняння окремих кампаній, не часовий ряд.</p></div>
}
export default function ImmersiveCase(p:Props){
 const root=useRef<HTMLElement>(null),progress=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null)
 const [image,setImage]=useState(0),[step,setStep]=useState(0),[active,setActive]=useState('overview'),[galleryIndex,setGalleryIndex]=useState(0)
 const sections=[['overview','Огляд'],...(p.metrics.length?[['results',p.numericResults?'Результати':'Реалізовано']]:[]),['strategy','Стратегія'],...(p.steps.length?[['process','Реалізація']]:[]),...(p.gallery.length?[['gallery','Веброзробка']]:[])]
 const hero=p.images[image]||p.images[0],gallery=p.gallery[galleryIndex]
 useEffect(()=>{
  let frame=0
  const update=()=>{frame=0;const el=root.current;if(!el)return;const r=el.getBoundingClientRect();const length=Math.max(1,r.height-window.innerHeight);const f=Math.max(0,Math.min(1,-r.top/length));if(progress.current)progress.current.style.transform='scaleX('+f+')';const nodes=Array.from(el.querySelectorAll<HTMLElement>('[data-ic-chapter]'));let id=nodes[0]?.id||'overview';for(const n of nodes)if(n.getBoundingClientRect().top<=window.innerHeight*.38)id=n.id;setActive(id)}
  const request=()=>{if(!frame)frame=requestAnimationFrame(update)}
  window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);request()
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',request);window.removeEventListener('resize',request)}
 },[])
 useGSAP(()=>{
  const el=root.current;if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   gsap.fromTo(el.querySelectorAll('.ic-hero-copy > *'),{y:36,opacity:0},{y:0,opacity:1,duration:.95,stagger:.1,ease:'power3.out',clearProps:'opacity,transform'})
   gsap.fromTo('.ic-hero-media',{clipPath:'inset(0 0 0 12%)'},{clipPath:'inset(0 0 0 0%)',duration:1.15,ease:'power4.out',clearProps:'clipPath'})
   el.querySelectorAll<HTMLElement>('[data-ic-reveal]').forEach(n=>gsap.fromTo(n,{y:40,opacity:.2},{y:0,opacity:1,duration:.85,ease:'power3.out',clearProps:'transform,opacity',scrollTrigger:{trigger:n,start:'top 90%',once:true}}))
   const desktop=gsap.matchMedia();desktop.add('(min-width: 900px)',()=>{gsap.to('.ic-hero-image',{yPercent:8,scale:1.1,ease:'none',scrollTrigger:{trigger:'.ic-hero',start:'top top',end:'bottom top',scrub:.8}});gsap.to('.ic-strategy-index',{yPercent:18,ease:'none',scrollTrigger:{trigger:'.ic-strategy',start:'top bottom',end:'bottom top',scrub:1}})})
   return()=>desktop.revert()
  })
  return()=>mm.revert()
 },{scope:root})
 function jump(id:string){document.getElementById(id)?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}
 return <article ref={root} className="ic-case">
  <header className="ic-hero" id="overview" data-ic-chapter>
   <div className="ic-hero-media"><div className="ic-hero-image"><img key={hero.src} src={hero.src} alt={hero.alt} fetchPriority="high"/></div><div className="ic-hero-mask"/><div className="ic-red-diagonal"/>{hero.illustration&&<a className="ic-credit" href="/art-attributions.txt">Ілюстрація</a>}</div>
   <div className="ic-hero-copy"><TransitionLink className="ic-back" href="/cases">← Усі кейси</TransitionLink><p className="ic-kicker">PTS / CASE {String(p.index).padStart(2,'0')}</p><h1>{p.name}<em>.</em></h1><p className="ic-summary">{p.summary}</p><div className="ic-facts"><div><small>НІША</small><b>{p.category}</b></div>{p.geo&&<div><small>ГЕО</small><b>{p.geo}</b></div>}</div><button className="ic-primary" onClick={()=>jump(p.metrics.length?'results':'strategy')}>ДОСЛІДИТИ КЕЙС <span>↓</span></button></div>
   {p.images.length>1&&<div className="ic-image-tabs" role="group" aria-label="Фото проєкту">{p.images.map((item,i)=><button key={item.src} aria-label={item.alt} aria-pressed={image===i} onClick={()=>setImage(i)}>{String(i+1).padStart(2,'0')}</button>)}</div>}
  </header>
  <nav className="ic-chapters" aria-label="Розділи кейсу"><div className="ic-chapter-inner">{sections.map(([id,label])=><button key={id} aria-current={active===id?'location':undefined} onClick={()=>jump(id)}>{label}</button>)}</div><div className="ic-progress" ref={progress}/></nav>
  {p.metrics.length>0&&<section id="results" data-ic-chapter className="ic-results"><div data-ic-reveal><p className="ic-kicker">01 / {p.numericResults?'PERFORMANCE':'DELIVERABLES'}</p><h2>{p.numericResults?'Результати в цифрах':'Що реалізували'}<em>.</em></h2></div><div className="ic-metrics" style={{gridTemplateColumns:'repeat('+Math.min(p.metrics.length,4)+',minmax(0,1fr))'}}>{p.metrics.map(m=><div data-ic-reveal key={m.label}><AnimatedMetric value={m.value}/><p>{m.label}</p></div>)}</div>{p.campaigns?.length?<Analytics rows={p.campaigns}/>:null}</section>}
  <section id="strategy" data-ic-chapter className="ic-strategy"><div className="ic-strategy-index" aria-hidden="true">02<span>.</span></div><div data-ic-reveal><p className="ic-kicker">02 / THE CHALLENGE</p><h2>Від задачі<br/>до <em>рішення.</em></h2><p className="ic-task">{p.task}</p></div><div className="ic-solutions" data-ic-reveal><p className="ic-kicker">НАШ ПІДХІД</p>{p.solutions.map((s,i)=><div key={s}><small>{String(i+1).padStart(2,'0')}</small><p>{s}</p><ArrowIcon/></div>)}</div></section>
  {p.steps.length>0&&<section id="process" data-ic-chapter className="ic-process"><div data-ic-reveal><p className="ic-kicker">03 / EXECUTION</p><h2>Як ми <em>працювали.</em></h2></div><div className="ic-process-grid"><div className="ic-steps">{p.steps.map((s,i)=><button key={s.title} aria-pressed={step===i} onClick={()=>setStep(i)}><small>{String(i+1).padStart(2,'0')}</small><span>{s.title}</span><ArrowIcon/></button>)}</div><div className="ic-step-detail" key={step}><span aria-hidden="true">{String(step+1).padStart(2,'0')}</span><div><h3>{p.steps[step].title}</h3><p>{p.steps[step].text}</p></div></div></div></section>}
  {gallery&&<section id="gallery" data-ic-chapter className="ic-gallery"><div className="ic-gallery-heading" data-ic-reveal><div><p className="ic-kicker">04 / DIGITAL PRODUCT</p><h2>Реалізовані <em>рішення.</em></h2></div>{p.url&&<a href={p.url} target="_blank" rel="noopener noreferrer">Відкрити сайт <ArrowIcon/></a>}</div><div className="ic-browser" data-ic-reveal><div className="ic-browser-bar"><span><i/><i/><i/></span><span>{p.url?new URL(p.url).hostname:p.name}</span><button aria-label="Збільшити зображення" onClick={()=>dialog.current?.showModal()}>⤢</button></div><button className="ic-screen" onClick={()=>dialog.current?.showModal()} aria-label={'Збільшити: '+gallery.alt}><img key={gallery.src} src={gallery.src} alt={gallery.alt} loading="lazy"/></button></div><div className="ic-thumbs">{p.gallery.map((g,i)=><button key={g.src} aria-pressed={galleryIndex===i} onClick={()=>setGalleryIndex(i)}><img src={g.src} alt={g.alt} loading="lazy"/><span>{String(i+1).padStart(2,'0')}</span></button>)}</div><dialog className="ic-dialog" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><button aria-label="Закрити" onClick={()=>dialog.current?.close()}>×</button><img src={gallery.src} alt={gallery.alt}/></dialog></section>}
  <nav className="ic-end" aria-label="Навігація кейсами"><TransitionLink href={'/cases/'+p.previous.slug}><small>← ПОПЕРЕДНІЙ КЕЙС</small><strong>{p.previous.name}</strong></TransitionLink><TransitionLink href="/cases" className="ic-all">УСІ КЕЙСИ</TransitionLink><TransitionLink href={'/cases/'+p.next.slug}><small>НАСТУПНИЙ КЕЙС →</small><strong>{p.next.name}</strong></TransitionLink></nav>
 </article>
}
