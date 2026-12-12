import type {Metadata} from 'next'
import CaseOrbit from '@/components/reference/CaseOrbit'
import './orbit.css'
export const metadata:Metadata={title:'Кейси',description:'Реальні проєкти PTS Cooperation та результати рекламних кампаній.'}
export default function Cases(){return <CaseOrbit/>}
