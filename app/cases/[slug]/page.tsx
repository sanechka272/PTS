import {notFound} from 'next/navigation'
import {projects} from '@/lib/projects'
import SplitHeading from '@/components/motion/SplitHeading'
import {TransitionLink} from '@/components/motion/PageTransition'
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);return {title:p?.name||'Кейс'}}
export default async function Case({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(x=>x.slug===slug);if(!p)notFound();return <section className="detail"><TransitionLink href="/cases">← Усі кейси</TransitionLink><SplitHeading as="h1">{p.name}<span className="dot">.</span></SplitHeading><p>{p.description}</p><img src={p.art} alt=""/>{p.url&&<a href={p.url} target="_blank" rel="noreferrer">Відкрити сайт ↗</a>}</section>}
