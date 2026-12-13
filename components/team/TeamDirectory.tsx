'use client'
import {useState} from 'react'
import {teamCategories,type TeamCategory,type TeamEntry} from '@/lib/team'

const symbols:Record<TeamCategory,string>={client:'♚',marketing:'♞',development:'♜',analytics:'♟',design:'♛'}
export default function TeamDirectory({entries}:{entries:TeamEntry[]}){
 const [filter,setFilter]=useState<TeamCategory|'all'>('all')
 const shown=filter==='all'?entries:entries.filter(m=>m.category===filter)
 const members=entries.filter(m=>m.kind==='member')
 const categories=[{id:'all' as const,label:'Уся команда'},...teamCategories]
 return <section className="pt-team-directory" aria-labelledby="pt-team-directory-title">
  <h2 id="pt-team-directory-title" className="pt-team-sr-only">Учасники та напрями роботи команди</h2>
  <div className="pt-team-filters" role="group" aria-label="Фільтрувати команду за спеціалізацією">
   {categories.map(c=>{
    const count=entries.filter(m=>m.kind==='member'&&(c.id==='all'||m.category===c.id)).length
    return <button type="button" key={c.id} aria-pressed={filter===c.id} aria-controls="pt-team-list" onClick={()=>setFilter(c.id)}>{c.label}{count>0&&<span> ({count})</span>}</button>
   })}
  </div>
  <p className="pt-team-sr-only" aria-live="polite">Показано записів: {shown.length}</p>
  <div className="pt-team-grid" id="pt-team-list">
   {shown.map((m,i)=><article className="pt-team-card" key={m.id} style={{'--pt-team-order':i} as React.CSSProperties}>
    <div className={'pt-team-portrait'+(m.photo?' has-photo':'')}>
     {m.photo?<img src={m.photo} alt={m.name} width={600} height={680} loading="lazy" decoding="async"/>:<div className="pt-team-placeholder" aria-hidden="true"><span>{m.initials||symbols[m.category]}</span>{m.kind==='member'&&<small>PTS / TEAM</small>}</div>}
    </div>
    <div className="pt-team-card-copy">
     <h3>{m.name}</h3>
     <p className="pt-team-role">{m.role}</p>
     <div className="pt-team-skills" aria-label="Спеціалізація" role="group">{m.skills.map(s=><span key={s}>{s}</span>)}</div>
     <p className="pt-team-description">{m.description}</p>
    </div>
   </article>)}
   <button type="button" className="pt-team-all" onClick={()=>setFilter('all')} aria-controls="pt-team-list">
    <span className="pt-team-all-copy"><strong>Вся<br/>команда</strong><span>{members.length} {members.length===1?'опублікований профіль':'опублікованих профілів'}</span></span>
    <span className="pt-team-all-art" aria-hidden="true">♞</span><span className="pt-team-all-arrow" aria-hidden="true">→</span>
   </button>
  </div>
 </section>
}
