import type {Metadata} from 'next'
import {teamEntries} from '@/lib/team'
import TeamDirectory from '@/components/team/TeamDirectory'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'
import '../pts-reference.css'
import './team.css'

export const metadata:Metadata={title:'Команда',description:'Спеціалісти PTS Cooperation з маркетингу, розробки, дизайну та аналітики.'}
export default function Team(){
 return <div className="pts-team-page">
  <div className="pt-team-scene" aria-hidden="true">
   <div className="pt-team-scene-light"/>
   <div className="pt-team-rock pt-team-rock-one"/><div className="pt-team-rock pt-team-rock-two"/><div className="pt-team-rock pt-team-rock-three"/>
   <div className="pt-team-hero-orbit pt-team-hero-orbit-back"/>
   <img className="pt-team-hero-king" src="/brand/king-isolated.webp" alt="" width={1024} height={1536} fetchPriority="high" decoding="async"/>
   <div className="pt-team-hero-orbit pt-team-hero-orbit-front"/>
  </div>
  <header className="pt-team-hero">
    <p className="pt-team-kicker">НАША КОМАНДА</p>
    <h1>Команда PTS<span>.</span></h1>
    <p className="pt-team-intro">Експерти, які створюють<br/>результат.</p>
  </header>
  <TeamDirectory entries={teamEntries}/>
  <section className="pt-team-recruit" aria-labelledby="pt-team-recruit-title">
   <div className="pt-team-recruit-art" aria-hidden="true"/>
   <h2 id="pt-team-recruit-title">Приєднуйся<br/>до команди PTS<span>.</span></h2>
   <p>Ми відкриті до співпраці зі спеціалістами, які хочуть створювати digital-проєкти.</p>
   <TransitionLink className="pt-team-recruit-link" href="/about#contact">Приєднатися до команди <ArrowIcon/></TransitionLink>
  </section>
 </div>
}
