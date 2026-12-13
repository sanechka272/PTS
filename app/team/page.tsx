import type {Metadata} from 'next'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero} from '@/components/reference/ReferenceParts'
import TeamDirectory from '@/components/team/TeamDirectory'
import {teamEntries} from '@/lib/team'
import '../pts-reference.css'
import './team.css'

export const metadata:Metadata={title:'Команда',description:'Спеціалісти PTS Cooperation з маркетингу, розробки, дизайну та аналітики.'}

export default function Team(){
 return <ReferenceMotion>
  <div className="pts-team-classic">
   <ReferenceHero label="КОМАНДА" title="Команда PTS" description="Спеціалісти з маркетингу, розробки та аналітики, які працюють над задачами бізнесу."/>
   <TeamDirectory entries={teamEntries}/>
  </div>
 </ReferenceMotion>
}
