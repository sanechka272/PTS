'use client'
import ArrowIcon from '@/components/ArrowIcon'
import {useRef,useState} from 'react'
import './home-cases.css'
import {publishedCases} from '@/lib/performance-cases'
import {caseLogos} from '@/lib/case-logos'
import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

const caseArt=[
 {slug:'do-laser',name:'DO LASER & MASSAGE',category:'Клініки / Б’юті',art:'/redesign/catalog-clinic.webp'},
 {"slug":"aris-limassol","name":"ARIS LIMASSOL","category":"Спорт","art":"/redesign/sport-case.svg"},
 {"slug":"annsavi-clinic","name":"ANNSAVI CLINIC","category":"Клініки / Б’юті","art":"/redesign/catalog-clinic.webp"},
 {"slug":"811-dental-service","name":"811 DENTAL SERVICE","category":"Стоматологія","art":"/redesign/catalog-reception.webp"},
 {slug:'cyprus-real-estate',name:'REALTIKA',category:'Нерухомість',art:'/portfolio/cases-mountain.webp'},
 {slug:'mk-invest',name:'MK-INVEST',category:'E-commerce',art:'/portfolio/cases-wave.webp'},
 {slug:'reset-clinic',name:'RESET CLINIC',category:'Клініки',art:'/portfolio/cases-building.webp'},
 {slug:'aqua-crystal',name:'AQUA CRYSTAL',category:'Послуги',art:'/portfolio/cases-fabric.webp'},
 {slug:'the-camp',name:'THE CAMP',category:'Освіта',art:'/redesign/detail-mountain.webp'},
 {slug:'cottage-town',name:'Котеджне містечко',category:'Будівництво',art:'/redesign/catalog-houses.webp'},
 {slug:'renovation-usa',name:'Ремонт у США',category:'Послуги / США',art:'/redesign/catalog-renovation.webp'}
]
const cases=publishedCases.map(p=>({...p,art:caseArt.find(a=>a.slug===p.slug)?.art||p.art}))
const results=[{value:'478',label:'лідів / міс.',project:'COZY COTTAGE'},{value:'$12.8',label:'CPL',project:'Нерухомість · Кіпр'},{value:'3 789',label:'лідів / міс.',project:'REALTIKA · Кіпр'}]
export default function PortfolioDiptych(){
 const root=useRef<HTMLElement>(null)
 const track=useRef<HTMLDivElement>(null)
 const [active,setActive]=useState(0)
 function move(direction:number){
  const el=track.current
  if(!el)return
  const items=Array.from(el.children) as HTMLElement[]
  const max=el.scrollWidth-el.clientWidth
  if(max<=1)return
  const first=items[0],second=items[1]
  const step=second?second.offsetLeft-first.offsetLeft:first.offsetWidth
  const next=direction>0?(el.scrollLeft>=max-3?0:Math.min(max,el.scrollLeft+step)):(el.scrollLeft<=3?max:Math.max(0,el.scrollLeft-step))
  el.scrollTo({left:next,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
 }
 function sync(){
  const el=track.current;if(!el)return
  const items=Array.from(el.children) as HTMLElement[]
  const origin=items[0]?.offsetLeft||0
  let index=0,dist=Infinity
  items.forEach((item,i)=>{const d=Math.abs(item.offsetLeft-origin-el.scrollLeft);if(d<dist){dist=d;index=i}})
  setActive(index)
 }
 useGSAP(()=>{
  const el=root.current
  if(!el)return
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const q=gsap.utils.selector(el)
   const panel=el.querySelector('.pts-case-showcase')
   if(!panel)return
   gsap.fromTo(q('.pts-case-heading-text'),{yPercent:100},{yPercent:0,duration:.85,ease:'expo.out',scrollTrigger:{trigger:panel,start:'top 83%',once:true}})
   const desktop=gsap.matchMedia()
   desktop.add('(min-width:901px)',()=>{
    const tl=gsap.timeline({scrollTrigger:{trigger:panel,start:'top 92%',end:'top 12%',scrub:true,invalidateOnRefresh:true}})
    tl.fromTo(q('.pts-case-art img'),{scale:1.045,xPercent:0},{scale:1,xPercent:0,ease:'none',duration:1},0)
    tl.fromTo(q('.pts-case-carousel'),{y:28,opacity:.65},{y:0,opacity:1,duration:.65,ease:'power2.out',clearProps:'transform,opacity'},.08)
    tl.fromTo(q('.pts-case-results'),{y:16,opacity:.75},{y:0,opacity:1,duration:.35,ease:'power2.out'},.64)
    gsap.fromTo(q('.pts-case-card > img'),{scale:1.09},{scale:1,duration:.8,stagger:.08,ease:'power3.out',clearProps:'transform',scrollTrigger:{trigger:q('.pts-case-carousel')[0],start:'top 88%',once:true}})
   })
   desktop.add('(max-width:900px)',()=>{
    gsap.fromTo(q('.pts-case-carousel'),{y:18,opacity:.75},{y:0,opacity:1,duration:.6,ease:'power2.out',clearProps:'transform,opacity',scrollTrigger:{trigger:q('.pts-case-carousel')[0],start:'top 92%',once:true}})
   })
   const sites=el.querySelector('.pts-sites-portal')
   if(sites){
    gsap.fromTo(q('.pts-sites-editorial-copy>*'),{y:18,opacity:.7},{y:0,opacity:1,duration:.72,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:sites,start:'top 86%',once:true}})
    desktop.add('(min-width:901px)',()=>{
     gsap.fromTo(q('.pts-sites-art img'),{scale:1.035},{scale:1,ease:'none',scrollTrigger:{trigger:sites,start:'top bottom',end:'center center',scrub:true}})
    })
   }
   let alive=true
   document.fonts.ready.then(()=>{if(alive)ScrollTrigger.refresh()})
   return()=>{alive=false;desktop.revert()}
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="pts-portfolio" aria-label="Портфоліо PTS">
  <section id="home-cases" className="pts-case-showcase pts-case-cinematic" aria-labelledby="pts-case-title">
   <div className="pts-case-art" aria-hidden="true"><img src="/portfolio/cases-statue-hq.jpg" alt="" width={1122} height={1402} loading="lazy" decoding="async"/></div>
   <div className="pts-case-shade" aria-hidden="true"/>
   <div className="pts-case-geometry" aria-hidden="true"/>
   <p className="pts-case-kicker"><i aria-hidden="true"/>КЕЙСИ</p>
   <div className="pts-case-content">
    <header className="pts-case-header">
     <TransitionLink href="/cases" className="pts-case-heading"><h2 id="pts-case-title"><span className="pts-case-heading-text">КЕЙСИ<span className="portfolio-period" aria-hidden="true"/></span></h2></TransitionLink>
     <p>Реальні проєкти.<br/>Вимірний<br/>результат.</p>
    </header>
    <div className="pts-case-carousel" aria-label="Галерея кейсів">
     <button type="button" className="pts-case-nav pts-case-prev" aria-label="Попередні кейси" onClick={()=>move(-1)}>‹</button>
     <div ref={track} className="pts-case-cards" onScroll={sync} tabIndex={0} aria-label="Кейси — гортайте горизонтально" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}}}>
      {cases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} aria-label={p.category+': '+p.name} className={'pts-case-card'+(i===active?' is-active':'')}><img src={p.art} alt="" width={246} height={264} loading="lazy" decoding="async"/><span className="pts-case-category"><i aria-hidden="true"/>{p.category}</span><span className="pts-case-logo"><img src={caseLogos[p.slug]} alt={p.name} loading="lazy" decoding="async"/></span><span className="pts-case-card-label">{p.name}</span><span className="pts-case-arrow" aria-hidden="true"><ArrowIcon/></span></TransitionLink>)}
     </div>
     <button type="button" className="pts-case-nav pts-case-next" aria-label="Наступні кейси" onClick={()=>move(1)}>›</button>
    </div>
    <div className="pts-case-bottom">
     <div className="pts-case-results" aria-label="Результати рекламних кампаній">
      {results.map(r=><div key={r.value} className="pts-case-stat"><AnimatedMetric value={r.value}/><span>{r.label}</span><small>{r.project}</small></div>)}
     </div>
     <TransitionLink href="/cases" className="pts-case-cta">ПЕРЕГЛЯНУТИ ВСІ КЕЙСИ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
    </div>
   </div>
  </section>
  <section id="home-sites" className="pts-sites-portal pts-sites-editorial" aria-labelledby="pts-sites-title">
   <div className="pts-sites-art" aria-hidden="true"><img src="/portfolio/sites-portal-art.webp" alt="" width={1983} height={793} loading="lazy" decoding="async"/></div>
   <div className="pts-sites-shade" aria-hidden="true"/>
   <div className="pts-sites-editorial-copy">
    <div className="pts-sites-kicker"><span aria-hidden="true"/>ПОРТФОЛІО<br/>ВЕБСАЙТІВ</div>
    <h2 id="pts-sites-title"><span>НАШІ</span><span>САЙТИ<span className="pts-sites-period">.</span></span></h2>
    <p>Відкривайте та тестуйте наші сайти прямо у портфоліо. Без переходів на інші вкладки.</p>
    <TransitionLink href="/sites" className="pts-sites-editorial-cta">ВІДКРИТИ ПОРТФОЛІО <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
   </div>
  </section>
 </section>
}
