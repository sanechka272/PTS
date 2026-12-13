import type {Metadata} from 'next'
import {teamEntries} from '@/lib/team'
import TeamDirectory from '@/components/team/TeamDirectory'
import {TransitionLink} from '@/components/motion/PageTransition'
import '../pts-reference.css'
import './team.css'

export const metadata:Metadata={title:'Команда',description:'Спеціалісти PTS Cooperation з маркетингу, розробки, дизайну та аналітики.'}
export default function Team(){
 return <div className="pts-team-page">
  <header className="pt-team-hero">
   <div className="pt-team-hero-art" aria-hidden="true"><img src="/brand/services-knight.webp" alt="" width={1041} height={410} fetchPriority="high" decoding="async"/></div>
   <div className="pt-team-hero-copy">
    <p className="pt-team-kicker">НАША КОМАНДА</p>
    <h1>Команда<span>.</span></h1>
    <p className="pt-team-intro">Спеціалісти з маркетингу, розробки та аналітики, які працюють над задачами бізнесу.</p>
   </div>
  </header>
  <TeamDirectory entries={teamEntries}/>
  <section className="pt-team-recruit" aria-labelledby="pt-team-recruit-title">
   <div className="pt-team-recruit-art" aria-hidden="true"/>
   <h2 id="pt-team-recruit-title">Приєднуйся<br/>до команди PTS<span>.</span></h2>
   <p>Ми відкриті до спілкування зі спеціалістами, які хочуть створювати digital-проєкти.</p>
   <TransitionLink className="pt-team-recruit-link" href="/about#contact">Зв’язатися з нами <span aria-hidden="true">↗</span></TransitionLink>
  </section>
 </div>
}
