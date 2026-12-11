import type {Metadata} from 'next'
import ReferenceMotion from '@/components/reference/ReferenceMotion'
import {ReferenceHero} from '@/components/reference/ReferenceParts'
import CasesGrid from '@/components/reference/CasesGrid'
import '../pts-reference.css'
import './catalog.css'
export const metadata:Metadata={title:'Кейси',description:'Реальні проєкти PTS Cooperation та результати рекламних кампаній.'}
export default function Cases(){return <ReferenceMotion><div className="pr-cases-page"><ReferenceHero label="КЕЙСИ" title={<>Реальні проєкти<br/>та вимірювані результати</>}/><CasesGrid/></div></ReferenceMotion>}
