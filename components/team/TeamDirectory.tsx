import type {TeamEntry} from '@/lib/team'
import {ReferenceButton} from '@/components/reference/ReferenceParts'
import ChessPieceIcon from './ChessPieceIcon'

export default function TeamDirectory({entries}:{entries:TeamEntry[]}){
 const order=['leadership','client','development','marketing','targeting','design','analytics']
 const ordered=[...entries].sort((a,b)=>order.indexOf(a.category)-order.indexOf(b.category))
 return <section className="pr-team-grid" aria-label="Команда PTS">
  {ordered.map(m=><article key={m.id} className={'pr-team-member'+(m.category==='leadership'?' pr-team-leadership':'')} data-pr-reveal>
   <div className="pr-member-visual" aria-hidden="true"><ChessPieceIcon piece={m.piece}/></div>
   <div className="pr-member-copy">
    <h2>{m.category==='development'?'Веброзробка та інтеграції':m.name}</h2>
    <ul className="pr-team-people">{m.members.map((person,i)=><li key={person.name+i}><strong>{person.name}</strong>{person.role&&<span className="pr-role">{person.role}</span>}</li>)}</ul>
    {m.description&&<p>{m.description}</p>}
   </div>
  </article>)}
  <section className="pr-team-cta" data-pr-reveal>
   <h2>Працюй з нашою командою<em>.</em></h2>
   <ReferenceButton href="/about#contact">Обговорити проєкт</ReferenceButton>
  </section>
 </section>
}
