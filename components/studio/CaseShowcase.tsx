'use client'
import {useState} from 'react'
import {performanceCases} from '@/lib/performance-cases'
import {TransitionLink} from '@/components/motion/PageTransition'
export default function CaseShowcase(){
 const [index,setIndex]=useState(0),p=performanceCases[index]
 const step=(by:number)=>setIndex(i=>(i+by+performanceCases.length)%performanceCases.length)
 return <section id="home-cases" className="studio-showcase" data-studio-reveal aria-labelledby="studio-cases-title">
  <div className="studio-section-top"><h2 id="studio-cases-title">Кейси<span>.</span></h2><TransitionLink href="/cases">Усі кейси ↗</TransitionLink></div>
  <div className="studio-case-stage">
   <div className="studio-case-art" aria-hidden="true"><img key={p.art} src={p.art} alt="" loading="lazy"/></div>
   <div className="studio-case-info" key={p.slug} aria-live="polite"><p className="studio-kicker">{p.category}</p><h3>{p.name}</h3><strong>{p.metric}</strong><span>{p.unit} · {p.secondary}</span><TransitionLink href={'/cases/'+p.slug}>Детальніше ↗</TransitionLink></div>
   <div className="studio-case-controls"><span>{String(index+1).padStart(2,'0')} / 03</span><button type="button" onClick={()=>step(-1)} aria-label="Попередній кейс">←</button><button type="button" onClick={()=>step(1)} aria-label="Наступний кейс">→</button></div>
  </div>
 </section>
}
