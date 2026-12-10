import type {Metadata} from 'next'
import StudioMotion from '@/components/studio/StudioMotion'
import {StudioTitle,StudioIndex,StudioCta} from '@/components/studio/StudioContent'
import {TransitionLink} from '@/components/motion/PageTransition'
import {performanceCases} from '@/lib/performance-cases'
import {projects} from '@/lib/projects'
import '../studio-redesign.css'
export const metadata:Metadata={title:'Кейси'}
export default function Cases(){return <StudioMotion><StudioTitle kicker="PERFORMANCE / RESULTS" title="Кейси" description="Результати рекламних кампаній у цифрах, з контекстом кожного проєкту."/><div className="studio-case-list">{performanceCases.map((p,i)=><TransitionLink href={'/cases/'+p.slug} key={p.slug} className="studio-case-row" data-studio-reveal><span className="studio-case-number">0{i+1}</span><div><p className="studio-kicker">{p.category}</p><h2>{p.name}</h2></div><div><strong>{p.metric}</strong><p>{p.unit} · {p.secondary}</p></div><span className="studio-row-arrow">↗</span></TransitionLink>)}</div><section className="studio-other-projects" data-studio-reveal><h2>Інші проєкти<span>.</span></h2>{projects.map(p=><TransitionLink key={p.slug} href={'/cases/'+p.slug}><strong>{p.name}</strong><span>{p.description}</span><b>↗</b></TransitionLink>)}</section><StudioCta/><StudioIndex/></StudioMotion>}
