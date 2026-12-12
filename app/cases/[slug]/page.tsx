import {notFound,redirect} from 'next/navigation'
import {projects} from '@/lib/projects'
import {performanceCases} from '@/lib/performance-cases'
import {caseEditorial} from '@/lib/case-editorial'
import {caseContent,type CaseContent} from '@/lib/case-content'
import PremiumCase from '@/components/reference/PremiumCase'
import './premium-case.css'
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({...p,category:'Digital',geo:'',metrics:[],task:p.description,illustration:true}))]
export function generateStaticParams(){return all.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=all.find(x=>x.slug===slug);return {title:p?.name||'Кейс',description:p?.description}}
export default async function Case({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;if(slug==='realtika')redirect('/cases/cyprus-real-estate');const p=all.find(x=>x.slug===slug);if(!p)notFound()
 const i=all.indexOf(p),prev=all[(i+all.length-1)%all.length],next=all[(i+1)%all.length],e=caseEditorial[slug]
 const c:CaseContent=caseContent[slug]||{}
 const hero=e?.hero||{src:p.art,alt:p.name,illustration:p.illustration}
 const gallery=e?.gallery||[]
 const work=c.work||e?.steps.map(s=>({label:s.title,title:s.title,text:s.text,points:[]}))||[]
 return <PremiumCase key={slug} slug={slug} name={p.name} index={i+1} summary={e?.summary||p.description} category={e?.category||p.category} geo={slug==='the-camp'?'Україна та ЄС':p.geo} task={e?.task||p.task} solutions={e?.solutions||[]} work={work} metrics={c.metrics||p.metrics} outputs={e?.outputs||[]} hero={hero} gallery={gallery} url={'url'in p?p.url:undefined} content={c} previous={{name:prev.name,slug:prev.slug}} next={{name:next.name,slug:next.slug}}/>
}
