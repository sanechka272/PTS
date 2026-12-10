import StudioMotion from '@/components/studio/StudioMotion'
import {StudioTitle,StudioIndex,StudioCta,studioServices,StudioButton} from '@/components/studio/StudioContent'
import '../studio-redesign.css'
export const metadata={title:'Послуги'}
const ids=['performance','web','creative','analytics']
export default function Services(){return <StudioMotion><StudioTitle kicker="НАПРЯМИ РОБОТИ / 01—04" title="Послуги" description="Від першого рекламного контакту до вимірюваної конверсії."/><div className="studio-service-list">{studioServices.map((s,i)=><section id={ids[i]} key={s.href} data-studio-reveal><div className="studio-service-visual"><img src={s.art} alt="" loading="lazy"/><span>0{i+1}</span></div><div><p className="studio-kicker">{s.tag}</p><h2>{s.title}<span>.</span></h2><p>{s.text}</p><StudioButton href={i===0?'/cases':i===1?'/sites':'/contacts'}>{i===0?'Переглянути кейси':i===1?'Переглянути сайти':'Обговорити завдання'}</StudioButton></div></section>)}</div><StudioCta/><StudioIndex/></StudioMotion>}
