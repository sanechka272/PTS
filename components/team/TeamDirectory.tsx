'use client'
import {useState,type CSSProperties} from 'react'
import {teamCategories,type TeamCategory,type TeamEntry} from '@/lib/team'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'
import ChessPieceIcon from './ChessPieceIcon'

export default function TeamDirectory({entries}:{entries:TeamEntry[]}){
 const [filter,setFilter]=useState<TeamCategory|'all'>('all')
 const shown=filter==='all'?entries:entries.filter(m=>m.category===filter)
 const categories=[{id:'all' as const,label:'Уся команда'},...teamCategories.filter(c=>entries.some(m=>m.category===c.id))]
 return <section className="pt-team-directory" aria-labelledby="pt-team-directory-title">
  <h2 id="pt-team-directory-title" className="pt-team-sr-only">Учасники та напрями роботи команди</h2>
  <div className="pt-team-filters" role="group" aria-label="Фільтрувати команду за спеціалізацією">
   {categories.map(c=><button type="button" key={c.id} aria-pressed={filter===c.id} aria-controls="pt-team-list" onClick={()=>setFilter(c.id)}>{c.label}</button>)}
  </div>
  <p className="pt-team-sr-only" aria-live="polite">Показано напрямів: {shown.length}</p>
  <div className="pt-team-grid" id="pt-team-list">
   {shown.map((m,i)=><article className={"pt-team-card"+(m.category==='leadership'?' pt-team-leadership':'')} key={m.id} style={{'--pt-team-order':i} as CSSProperties}>
    <div className="pt-team-card-link">
     <div className="pt-team-portrait pt-team-chess" aria-hidden="true"><ChessPieceIcon piece={m.piece}/></div>
     <div className="pt-team-card-copy">
      <div className="pt-team-card-heading"><h3>{m.name}</h3></div>
      <ul className="pt-team-members" aria-label="Учасники">{m.members.map((member,j)=><li key={member.name+j}><strong>{member.name}</strong>{member.role&&<span>{member.role}</span>}</li>)}</ul>
      {m.description&&<p className="pt-team-description">{m.description}</p>}
     </div>
     <TransitionLink href={m.href} className="pt-team-arrow" aria-label={m.name+' — детальніше'}><ArrowIcon/></TransitionLink>
    </div>
   </article>)}
  </div>
 </section>
}
