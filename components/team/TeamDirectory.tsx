import {type TeamEntry} from '@/lib/team'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'
import ChessPieceIcon from './ChessPieceIcon'

export default function TeamDirectory({entries}:{entries:TeamEntry[]}){
 const ordered=[...entries.filter(e=>e.category==='leadership'),...['development','marketing','targeting','design','analytics','client'].flatMap(category=>entries.filter(e=>e.category===category))]
 return <section className="pt-team-directory" aria-labelledby="pt-team-directory-title">
  <h2 id="pt-team-directory-title" className="pt-team-sr-only">Учасники та напрями роботи команди</h2>
  <div className="pt-team-grid" id="pt-team-list">
   {ordered.map(m=><article className={'pt-team-card'+(m.category==='leadership'?' pt-team-leadership':'')} key={m.id}>
    <div className="pt-team-chess" aria-hidden="true"><div className="pt-team-orbit"/><ChessPieceIcon piece={m.piece}/></div>
    <div className="pt-team-card-copy">
      <h3 className="pt-team-card-heading">{m.category==='development'?'Веброзробка та інтеграції':m.name}</h3>
      <ul className="pt-team-members" aria-label="Учасники">{m.members.map((member,j)=><li key={member.name+j}><strong>{member.name}</strong>{member.role&&<span>{member.role}</span>}</li>)}</ul>
      {m.description&&<p className="pt-team-description">{m.description}</p>}
    </div>
    <TransitionLink href={m.href} className="pt-team-arrow" aria-label={m.name+' — детальніше'}><ArrowIcon/></TransitionLink>
   </article>)}
  </div>
 </section>
}
