'use client'
import {useRef} from 'react'
import {gsap,ScrollTrigger,useGSAP} from '@/lib/gsap'
import {TransitionLink} from '@/components/motion/PageTransition'

const cases=[{slug:'the-camp',name:'The Camp'},{slug:'aqua-crystal',name:'Aqua Crystal'},{slug:'mk-invest',name:'MK-Invest'},{slug:'reset-clinic',name:'Reset Clinic'}]
const results=[{value:'470+',label:'лідів / міс.',project:'Котеджне містечко'},{value:'$12.8',label:'CPL',project:'Нерухомість · Кіпр'},{value:'3 789',label:'лідів',project:'Нерухомість · Кіпр'}]
export default function PortfolioDiptych(){
 const root=useRef<HTMLElement>(null)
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
    const tl=gsap.timeline({scrollTrigger:{trigger:panel,start:'top 92%',end:'top 12%',scrub:.65,invalidateOnRefresh:true}})
    tl.fromTo(q('.pts-case-art img'),{scale:1.07,xPercent:2},{scale:1,xPercent:0,ease:'none',duration:1},0)
    tl.fromTo(q('.pts-case-fabric'),{xPercent:-3,yPercent:7},{xPercent:0,yPercent:0,ease:'none',duration:1},0)
    tl.fromTo(q('.pts-case-card'),{xPercent:(i:number)=>25+i*13,yPercent:(i:number)=>40+i*13,rotationY:-30,rotation:-8,scale:1.12,opacity:.4},{xPercent:0,yPercent:0,rotationY:0,rotation:0,scale:1,opacity:1,duration:.7,stagger:.08,ease:'power2.out'},.08)
    tl.fromTo(q('.pts-case-results'),{y:16,opacity:.55},{y:0,opacity:1,duration:.35,ease:'power2.out'},.64)
   })
   desktop.add('(max-width:900px)',()=>{
    gsap.fromTo(q('.pts-case-card'),{y:18,opacity:.75},{y:0,opacity:1,duration:.6,stagger:.06,ease:'power2.out',scrollTrigger:{trigger:q('.pts-case-cards')[0],start:'top 92%',once:true}})
   })
   const sites=el.querySelector('.pts-sites-portal')
   if(sites){
    gsap.fromTo(q('.pts-sites-editorial-copy>*'),{y:18,opacity:.7},{y:0,opacity:1,duration:.72,stagger:.07,ease:'power3.out',scrollTrigger:{trigger:sites,start:'top 86%',once:true}})
    desktop.add('(min-width:901px)',()=>{
     gsap.fromTo(q('.pts-sites-art img'),{scale:1.035},{scale:1,ease:'none',scrollTrigger:{trigger:sites,start:'top bottom',end:'center center',scrub:.75}})
    })
   }
   let alive=true
   document.fonts.ready.then(()=>{if(alive)ScrollTrigger.refresh()})
   return()=>{alive=false;desktop.revert()}
  })
  return()=>mm.revert()
 },{scope:root})
 return <section ref={root} className="pts-portfolio" aria-label="Портфоліо PTS">
  <section className="pts-case-showcase" aria-labelledby="pts-case-title">
   <div className="pts-case-art" aria-hidden="true"><img src="/portfolio/statue-mobile.webp" alt="" width={1040} height={610} loading="lazy" decoding="async"/></div>
   <div className="pts-case-fabric" aria-hidden="true"><img src="/portfolio/statue-mobile.webp" alt="" width={1040} height={610} loading="lazy" decoding="async"/></div>
   <div className="pts-case-shade" aria-hidden="true"/>
   <div className="pts-case-content">
    <header className="pts-case-header">
     <TransitionLink href="/cases" className="pts-case-heading"><h2 id="pts-case-title"><span className="pts-case-heading-text">КЕЙСИ<span className="portfolio-period">.</span></span></h2></TransitionLink>
     <p>Реальні проєкти.<br/>Вимірний результат.</p>
    </header>
    <div className="pts-case-cards">
     {cases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} aria-label={p.name} className="pts-case-card"><img src={'/portfolio/thumb-'+(i+1)+'.webp'} alt="" width={246} height={208} loading="lazy" decoding="async"/><span className="pts-case-card-label">{p.name}<span aria-hidden="true">↗</span></span></TransitionLink>)}
    </div>
    <div className="pts-case-bottom">
     <div className="pts-case-results" aria-label="Результати рекламних кампаній">
      {results.map(r=><div key={r.value} className="pts-case-stat"><strong>{r.value}</strong><span>{r.label}</span><small>{r.project}</small></div>)}
     </div>
     <TransitionLink href="/cases" className="pts-case-cta">ПЕРЕГЛЯНУТИ ВСІ КЕЙСИ <span aria-hidden="true">↗</span></TransitionLink>
    </div>
   </div>
  </section>
  <section className="pts-sites-portal pts-sites-editorial" aria-labelledby="pts-sites-title">
   <div className="pts-sites-art" aria-hidden="true"><img src="/portfolio/sites-portal-art.webp" alt="" width={1983} height={793} loading="lazy" decoding="async"/></div>
   <div className="pts-sites-shade" aria-hidden="true"/>
   <div className="pts-sites-editorial-copy">
    <div className="pts-sites-kicker"><span aria-hidden="true"/>ПОРТФОЛІО<br/>ВЕБСАЙТІВ</div>
    <h2 id="pts-sites-title"><span>НАШІ</span><span>САЙТИ<span className="pts-sites-period">.</span></span></h2>
    <p>Продуктові сайти, що конвертують<br className="pts-sites-desktop-break"/> у реальні заявки.</p>
    <TransitionLink href="/sites" className="pts-sites-editorial-cta">ВІДКРИТИ ПОРТФОЛІО <span aria-hidden="true">↗</span></TransitionLink>
   </div>
  </section>
 </section>
}
