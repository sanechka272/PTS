import {notFound} from 'next/navigation'
import {projects} from '@/lib/projects'
import {performanceCases} from '@/lib/performance-cases'
import {caseEditorial} from '@/lib/case-editorial'
import CaseMotion from '@/components/reference/CaseMotion'
import ImmersiveCase from '@/components/reference/ImmersiveCase'
import CampCase from '@/components/reference/CampCase'
import './camp-case.css'
import '../../pts-reference.css'
import '../motion.css'
import './editorial.css'
import './immersive.css'
const all=[...performanceCases,...projects.filter(p=>!performanceCases.some(c=>c.slug===p.slug)).map(p=>({...p,category:'Digital',geo:'',metrics:[],task:p.description,illustration:true}))]
export function generateStaticParams(){return all.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=all.find(x=>x.slug===slug);return {title:p?.name||'Кейс',description:p?.description}}
export default async function Case({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;const p=all.find(x=>x.slug===slug);if(!p)notFound()
 const i=all.indexOf(p),prev=all[(i+all.length-1)%all.length],next=all[(i+1)%all.length]
 const e=caseEditorial[slug]
 const hero=e?.hero||{src:p.art,alt:p.name,illustration:p.illustration}
 const gallery=e?.gallery||[]
 const images=[hero,...gallery.filter(x=>x.src!==hero.src).slice(0,2)]
 const category=e?.category||p.category
 const results=p.metrics.length?p.metrics:e?.outputs||[]
 const url='url'in p?p.url:undefined
 if(slug==='the-camp')return <CampCase name={p.name} url={url} gallery={gallery} previous={{name:prev.name,slug:prev.slug}} next={{name:next.name,slug:next.slug}}/>
 return <CaseMotion key={slug}><ImmersiveCase name={p.name} index={i+1} summary={e?.summary||p.description} category={category} geo={p.geo} task={e?.task||p.task} solutions={e?.solutions||[p.description]} steps={e?.steps||[]} metrics={results} numericResults={p.metrics.length>0} images={images} gallery={gallery} url={url} previous={{name:prev.name,slug:prev.slug}} next={{name:next.name,slug:next.slug}}/></CaseMotion>
}
