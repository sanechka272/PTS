import type {ReactNode} from 'react'
import {TransitionLink} from '@/components/motion/PageTransition'
export function ReferenceHero({label,title,description}:{label:string;title:ReactNode;description?:string}){
 return <header className="pr-hero"><div className="pr-hero-visual" aria-hidden="true"><img src="/redesign/chess-hero.webp" alt="" fetchPriority="high"/></div><div className="pr-hero-copy"><p className="pr-kicker">{label}</p><h1>{title}<em>.</em></h1>{description&&<p className="pr-description">{description}</p>}</div></header>
}
export function ReferenceButton({href,children}:{href:string;children:ReactNode}){return <TransitionLink className="pr-button" href={href}>{children}<span aria-hidden="true">↗</span></TransitionLink>}
export function MetricSet({metrics}:{metrics:{value:string;label:string}[]}){return <div className="pr-metrics">{metrics.map(m=><div key={m.label}><strong>{m.value}</strong><span>{m.label}</span></div>)}</div>}
