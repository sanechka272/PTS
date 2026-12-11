import ArrowIcon from '@/components/ArrowIcon'
import AnimatedMetric from '@/components/motion/AnimatedMetric'
import type {ReactNode} from 'react'
import {TransitionLink} from '@/components/motion/PageTransition'
export function ReferenceHero({label,title,description,art="/art/pts-new-hero-art.webp",variant=""}:{label:string;title:ReactNode;description?:string;art?:string;variant?:string}){
 return <header className={"pr-hero "+variant}><div className="pr-hero-visual" aria-hidden="true"><img src={art} alt="" fetchPriority="high"/></div><div className="pr-hero-copy"><p className="pr-kicker">{label}</p><h1>{title}<em>.</em></h1>{description&&<p className="pr-description">{description}</p>}</div></header>
}
export function ReferenceButton({href,children}:{href:string;children:ReactNode}){return <TransitionLink className="pr-button" href={href}>{children}<span aria-hidden="true"><ArrowIcon/></span></TransitionLink>}
export function MetricSet({metrics}:{metrics:{value:string;label:string}[]}){return <div className="pr-metrics">{metrics.map(m=><div key={m.label}><AnimatedMetric value={m.value}/><span>{m.label}</span></div>)}</div>}
