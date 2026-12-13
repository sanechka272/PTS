'use client'
import ArrowIcon from '@/components/ArrowIcon'
import useNearViewport from '@/components/motion/useNearViewport'
import {useRef,useState} from 'react'
import './home-cases.css'
import {publishedCases} from '@/lib/performance-cases'
import {caseLogos,caseLogoDimensions,homeCaseLogoSrcSet} from '@/lib/case-logos'
import AnimatedMetric from '@/components/motion/AnimatedMetric'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

const cases=publishedCases
const results=[{value:'478',label:'лідів / міс.',project:'COZY COTTAGE'},{value:'$12.8',label:'CPL',project:'Нерухомість · Кіпр'},{value:'3 789',label:'лідів / міс.',project:'REALTIKA · Кіпр'}]
export default function PortfolioDiptych(){
 const root=useRef<HTMLElement>(null)
 const near=useNearViewport(root)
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
  if(!near)return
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
 },{scope:root,dependencies:[near],revertOnUpdate:true})
 return <section ref={root} className="pts-portfolio" aria-label="Портфоліо PTS">
  <section id="home-cases" className="pts-case-showcase pts-case-cinematic" aria-labelledby="pts-case-title">
   <div className="pts-case-art" aria-hidden="true"><img src="/portfolio/cases-statue-fast.jpg" srcSet="/portfolio/responsive/cases-statue-480.webp 480w, /portfolio/responsive/cases-statue-768.webp 768w, /portfolio/responsive/cases-statue-1122.webp 1122w" sizes="(max-width:900px) 100vw, 51vw" alt="" width={1122} height={1402} loading="lazy" fetchPriority="low" decoding="async"/></div>
   <div className="pts-case-shade" aria-hidden="true"/>
   <div className="pts-case-geometry" aria-hidden="true"/>
   <p className="pts-case-kicker"><i aria-hidden="true"/>КЕЙСИ</p>
   <div className="pts-case-content">
    <header className="pts-case-header">
     <TransitionLink href="/cases" className="pts-case-heading"><h2 id="pts-case-title"><span className="pts-case-heading-text">КЕЙСИ<span className="portfolio-period" aria-hidden="true"/></span></h2></TransitionLink>
     <p>Реальні проєкти.<br/>Вимірний<br/>результат.</p>
    </header>
    <div className="pts-case-carousel" role="group" aria-label="Галерея кейсів">
     <button type="button" className="pts-case-nav pts-case-prev" aria-label="Попередні кейси" onClick={()=>move(-1)}>‹</button>
     <div ref={track} className="pts-case-cards" role="region" onScroll={sync} tabIndex={0} aria-label="Кейси — гортайте горизонтально" onKeyDown={e=>{if(e.target!==e.currentTarget)return;if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1)}}}>
      {cases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} aria-label={p.category+': '+p.name} className={'pts-case-card'+(i===active?' is-active':'')} data-brand={p.slug}><span className="pts-case-category"><i aria-hidden="true"/>{p.category}</span><span className="pts-case-logo"><img src={caseLogos[p.slug]} srcSet={homeCaseLogoSrcSet(p.slug)} sizes="(max-width:600px) 30vw, (max-width:900px) 22vw, 14vw" width={caseLogoDimensions[p.slug]?.[0]} height={caseLogoDimensions[p.slug]?.[1]} alt={p.name} loading="lazy" decoding="async"/></span><span className="pts-case-card-label">{p.name}</span><span className="pts-case-arrow" aria-hidden="true"><ArrowIcon/></span></TransitionLink>)}
     </div>
     <button type="button" className="pts-case-nav pts-case-next" aria-label="Наступні кейси" onClick={()=>move(1)}>›</button>
    </div>
    <div className="pts-case-bottom">
     <div className="pts-case-results" role="group" aria-label="Результати рекламних кампаній">
      {results.map(r=><div key={r.value} className="pts-case-stat"><AnimatedMetric value={r.value}/><span>{r.label}</span><small>{r.project}</small></div>)}
     </div>
     <TransitionLink href="/cases" className="pts-case-cta">ПЕРЕГЛЯНУТИ ВСІ КЕЙСИ <span aria-hidden="true"><ArrowIcon/></span></TransitionLink>
    </div>
   </div>
  </section>
  <section id="home-sites" className="pts-sites-portal pts-sites-editorial" aria-labelledby="pts-sites-title">
   <div className="pts-sites-art" aria-hidden="true"><img src="/portfolio/sites-portal-art.webp" srcSet="/portfolio/responsive/sites-portal-640.webp 640w, /portfolio/responsive/sites-portal-960.webp 960w, /portfolio/responsive/sites-portal-1280.webp 1280w, /portfolio/responsive/sites-portal-1983.webp 1983w" sizes="(max-width:600px) 100vw, (max-width:900px) 100vw, 65vw" alt="" width={1983} height={793} loading="lazy" decoding="async"/></div>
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
