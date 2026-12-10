import StudioMotion from '@/components/studio/StudioMotion'
import {StudioTitle,StudioIndex,StudioCta} from '@/components/studio/StudioContent'
import '../studio-redesign.css'
export const metadata={title:'Команда'}
const roles=[['Стратегія','Аналіз бізнес-завдання та планування кампаній.'],['Performance','Запуск, тестування та оптимізація реклами.'],['Дизайн і розробка','Креативи, сайти та воронки.'],['Аналітика','Вимірювання результатів і перевірка гіпотез.']]
export default function Team(){return <StudioMotion><StudioTitle kicker="PTS / TEAM" title="Команда" description="Спеціалісти, які поєднують різні напрями digital в одному процесі."/><div className="studio-team-grid">{roles.map(([name,text],i)=><section key={name} data-studio-reveal><img src={i%2===0?'/art/king.svg':'/art/pawn.svg'} alt="" loading="lazy"/><div><span>0{i+1}</span><h2>{name}</h2><p>{text}</p></div></section>)}</div><StudioCta/><StudioIndex/></StudioMotion>}
