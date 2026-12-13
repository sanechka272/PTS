import type {Metadata} from 'next'
import {publishedCases} from '@/lib/performance-cases'
import {websitePortfolio} from '@/lib/website-portfolio'
import {teamEntries} from '@/lib/team'
import TeamDirectory from '@/components/team/TeamDirectory'
import {TransitionLink} from '@/components/motion/PageTransition'
import '../pts-reference.css'
import './team.css'

export const metadata:Metadata={title:'Команда',description:'Спеціалісти PTS Cooperation з маркетингу, розробки, дизайну та аналітики.'}

export default function Team(){
 const metrics=[
  {value:String(teamEntries.filter(m=>m.kind==='direction').length),label:'напрями роботи'},
  {value:String(publishedCases.length),label:'опублікованих кейсів'},
  {value:String(websitePortfolio.length),label:'сайтів у портфоліо'},
  {value:'12',label:'каналів залучення клієнтів'},
 ]
 return <div className="pts-team-page">
  <header className="pt-team-hero">
   <div className="pt-team-hero-art" aria-hidden="true">
    <div className="pt-team-hero-fabric"/>
    <img className="pt-team-hero-king" src="/brand/king-isolated.webp" alt="" width={1024} height={1536} fetchPriority="high" decoding="async"/>
   </div>
   <div className="pt-team-hero-copy">
    <p className="pt-team-kicker">КОМАНДА</p>
    <h1>Команда PTS<span aria-hidden="true">.</span></h1>
    <p className="pt-team-intro">Спеціалісти з маркетингу, розробки та аналітики, які працюють над задачами бізнесу.</p>
   </div>
  </header>
  <section className="pt-team-metrics" aria-label="PTS Cooperation у цифрах">
   {metrics.map(m=><div className="pt-team-metric" key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}
  </section>
  <TeamDirectory entries={teamEntries}/>
  <section className="pt-team-recruit" aria-labelledby="pt-team-recruit-title">
   <div className="pt-team-recruit-art" aria-hidden="true"/>
   <h2 id="pt-team-recruit-title">Хочеш у нашу команду<span>?</span></h2>
   <p>Ми відкриті до спілкування зі спеціалістами, які хочуть створювати digital-проєкти.</p>
   <TransitionLink className="pt-team-recruit-link" href="/about#contact">Зв’язатися з нами <span aria-hidden="true">↗</span></TransitionLink>
  </section>
 </div>
}
