import {notFound} from 'next/navigation'
import {projects} from '@/lib/projects'
import {performanceCases} from '@/lib/performance-cases'
import StudioMotion from '@/components/studio/StudioMotion'
import {StudioTitle,StudioIndex,StudioCta} from '@/components/studio/StudioContent'
import {TransitionLink} from '@/components/motion/PageTransition'
import '../../studio-redesign.css'
export function generateStaticParams(){return [...projects,...performanceCases].map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return {title:[...projects,...performanceCases].find(p=>p.slug===slug)?.name||'Кейс'}}
export default async function Case({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params
 const p=performanceCases.find(x=>x.slug===slug)
 const project=projects.find(x=>x.slug===slug)
 if(!p&&!project)notFound()
 return <StudioMotion><div className="studio-case-detail"><TransitionLink href="/cases">← Усі кейси</TransitionLink><StudioTitle title={p?.name||project!.name} kicker={p?.category||'РЕАЛІЗОВАНИЙ ПРОЄКТ'} description={p?.description||project!.description}/>{p?<div className="studio-detail-result" data-studio-reveal><p className="studio-kicker">РЕЗУЛЬТАТ КАМПАНІЇ</p><strong>{p.metric}</strong><p>{p.unit} · {p.secondary}</p><p className="studio-note">Додаткові дані щодо бюджету, періоду та методики підрахунку потребують підтвердження.</p></div>:<div className="studio-detail-image" data-studio-reveal><img src={project!.art} alt="Стилізована ілюстрація проєкту"/><a href={project!.url} target="_blank" rel="noopener noreferrer">Відкрити сайт ↗</a></div>}</div><StudioCta/><StudioIndex/></StudioMotion>
}
