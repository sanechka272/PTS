import type {Metadata} from 'next'
import CaseMotion from '@/components/reference/CaseMotion'
import CasesGrid from '@/components/reference/CasesGrid'
import '../pts-reference.css'
import './catalog.css'
import './motion.css'
export const metadata:Metadata={title:'Кейси',description:'Реальні проєкти PTS Cooperation та результати рекламних кампаній.'}
export default function Cases(){return <CaseMotion><div className="pr-cases-page"><header className="pr-catalog-hero"><div className="pr-hero-visual" aria-hidden="true"><picture><source media="(max-width: 768px)" srcSet="/redesign/catalog-villa.webp"/><img src="/redesign/catalog-architecture.webp" alt="" fetchPriority="high" decoding="async"/></picture></div><div className="pr-catalog-copy"><p className="pr-kicker">КЕЙСИ</p><h1>Реальні проєкти<br/>та вимірювані<br/>результати<em>.</em></h1><p className="pr-description">Комплексні digital-рішення, які генерують ліди, продажі та стабільне зростання.</p></div></header><CasesGrid/></div></CaseMotion>}
