'use client'
import {useState,type CSSProperties} from 'react'
import {teamCategories,type TeamCategory,type TeamEntry} from '@/lib/team'
import {TransitionLink} from '@/components/motion/PageTransition'
import ArrowIcon from '@/components/ArrowIcon'

export default function TeamDirectory({entries}:{entries:TeamEntry[]}){
 const [filter,setFilter]=useState<TeamCategory|'all'>('all')
 const shown=filter==='all'?entries:entries.filter(m=>m.category===filter)
 const categories=[{id:'all' as const,label:'Уся команда'},...teamCategories]
 return <section className="pt-team-directory" aria-labelledby="pt-team-directory-title">
  <h2 id="pt-team-directory-title" className="pt-team-sr-only">Учасники та напрями роботи команди</h2>
  <div className="pt-team-filters" role="group" aria-label="Фільтрувати команду за спеціалізацією">
   {categories.map(c=><button type="button" key={c.id} aria-pressed={filter===c.id} aria-controls="pt-team-list" onClick={()=>setFilter(c.id)}>{c.label}</button>)}
  </div>
  <p className="pt-team-sr-only" aria-live="polite">Показано записів: {shown.length}</p>
  <div className="pt-team-grid" id="pt-team-list">
   {shown.map((m,i)=><article className="pt-team-card" key={m.id} style={{'--pt-team-order':i} as CSSProperties}>
    <TransitionLink className="pt-team-card-link" href={m.href} aria-label={m.name+' — '+(m.href.includes('/services')?'детальніше про напрям роботи':'зв’язатися з командою')}>
     <div className="pt-team-portrait" aria-hidden="true"><img src={m.photo||m.art} alt="" loading="lazy" decoding="async" /></div>
     <div className="pt-team-card-copy">
      <div className="pt-team-card-heading"><h3>{m.name}</h3>{m.kind==='member'&&<p className="pt-team-role">{m.role}</p>}</div>
      <p className="pt-team-description">{m.description}</p>
     </div>
     <span className="pt-team-arrow" aria-hidden="true"><ArrowIcon/></span>
    </TransitionLink>
   </article>)}
  </div>
 </section>
}
